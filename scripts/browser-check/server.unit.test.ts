import { spawn, type ChildProcess } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { request } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let folder: string
let helper: ChildProcess
let port: number

beforeAll(async () => {
	folder = mkdtempSync(join(tmpdir(), 'browser-check-'))
	writeFileSync(join(folder, 'axe.js'), '// axe')
	const script = fileURLToPath(new URL('./server.mjs', import.meta.url))
	// Port 0: any free one, so a helper already running is left alone.
	helper = spawn(process.execPath, [script, join(folder, 'axe.js'), join(folder, 'evidence')], { env: { ...process.env, BROWSER_CHECK_PORT: '0' } })
	port = await new Promise<number>((resolve, reject) => {
		helper.once('exit', () => reject(new Error('the helper did not start')))
		helper.stdout!.on('data', (text) => resolve(Number(/127\.0\.0\.1:(\d+)/.exec(String(text))![1])))
	})
})
afterAll(() => {
	helper.kill()
	rmSync(folder, { recursive: true })
})

/** Sends the address exactly as written; `fetch` would tidy it first. */
const ask = (path: string, { method = 'GET', origin }: { method?: string; origin?: string } = {}) =>
	new Promise<number>((resolve, reject) => {
		request({ host: '127.0.0.1', port, path, method, headers: origin ? { origin } : {} }, (response) => {
			response.resume()
			resolve(response.statusCode!)
		})
			.on('error', reject)
			.end(method === 'POST' ? '{}' : undefined)
	})

describe('the browser check helper', () => {
	it('answers a malformed address with an error and keeps running', async () => {
		for (const method of ['GET', 'POST']) {
			for (const path of ['//', 'http://', '//:x']) expect([path, await ask(path, { method, origin: 'http://localhost:3000' })]).toEqual([path, 400])
		}
		expect(await ask('/axe.min.js')).toBe(200)
	})

	it('saves a result only for a site on this machine, and only inside the evidence folder', async () => {
		for (const origin of [undefined, 'null', 'https://localhost', 'http://localhost.evil.com', 'http://localhost:80@evil.com']) {
			expect([origin, await ask('/a.json', { method: 'POST', origin })]).toEqual([origin, 403])
		}
		const origin = 'http://localhost:3000'
		for (const path of ['/x.js', '/.x.json', '/..%2Fx.json']) expect([path, await ask(path, { method: 'POST', origin })]).toEqual([path, 403])
		expect(await ask('/a/../../b.json', { method: 'POST', origin })).toBe(200)
		expect(readFileSync(join(folder, 'evidence', 'b.json'), 'utf8')).toBe('{}')
		expect(existsSync(join(folder, 'evidence', 'a.json'))).toBe(false)
	})
})
