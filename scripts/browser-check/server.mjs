#!/usr/bin/env node
/**
 * Helper for the browser checks in this folder. It hands the check scripts and
 * axe to the browser tab, and writes what the tab sends back to a folder.
 * Nothing leaves this machine.
 *
 *   node scripts/browser-check/server.mjs <path to axe.min.js> <evidence folder>
 *
 * axe is not a dependency of this site: point at any copy of axe-core 4.14 or newer.
 */
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
/** The check scripts expect 5399; only the helper's own test sets another. */
const PORT = Number(process.env.BROWSER_CHECK_PORT ?? 5399)
const [axePath, evidenceDir] = process.argv.slice(2)
if (!axePath || !evidenceDir) {
	console.error('Usage: node scripts/browser-check/server.mjs <path to axe.min.js> <evidence folder>')
	process.exit(1)
}
readFileSync(axePath) // Fail now, not in the middle of a check.
mkdirSync(evidenceDir, { recursive: true })

/** A second result with the same name gets a number, so a failed run stays on record after a passing one. */
function unused(name) {
	const extension = extname(name)
	let path = join(evidenceDir, name)
	for (let n = 2; existsSync(path); n++) path = join(evidenceDir, `${basename(name, extension)}.run${n}${extension}`)
	return path
}

/** Only a site served from this machine may save results: any other open web page could reach this port too. */
const LOCAL_SITE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/
const RESULT_FILE = /^\w[\w.-]*\.(json|jpe?g|png)$/

createServer((request, response) => {
	const origin = request.headers.origin ?? ''
	if (LOCAL_SITE.test(origin)) response.setHeader('Access-Control-Allow-Origin', origin)
	response.setHeader('Cache-Control', 'no-store')
	let name
	try {
		name = basename(new URL(request.url, 'http://localhost').pathname)
	} catch {
		// An address such as `//`. Any open web page can send one, and it must not end a check run.
		response.statusCode = 400
		response.end('bad address')
		return
	}
	if (request.method === 'POST') {
		if (!LOCAL_SITE.test(origin) || !RESULT_FILE.test(name)) {
			response.statusCode = 403
			response.end('refused')
			return
		}
		const chunks = []
		request.on('data', (chunk) => chunks.push(chunk))
		request.on('end', () => {
			const body = Buffer.concat(chunks)
			// Screenshots arrive as base64 text.
			writeFileSync(unused(name), /\.(jpe?g|png)$/.test(name) ? Buffer.from(body.toString(), 'base64') : body)
			response.end('saved')
		})
		return
	}
	try {
		const body = readFileSync(name === 'axe.min.js' ? axePath : join(HERE, name))
		response.setHeader('Content-Type', 'text/javascript; charset=utf-8')
		response.end(body)
	} catch {
		response.statusCode = 404
		response.end('not found')
	}
}).listen(PORT, '127.0.0.1', function () {
	console.log(`Browser check helper on http://127.0.0.1:${this.address().port}, writing to ${evidenceDir}`)
})
