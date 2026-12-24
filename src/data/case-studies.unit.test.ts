import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { CASE_STUDIES } from './case-studies'

describe('CASE_STUDIES', () => {
	it('holds the headline figure for each project', () => {
		expect(Object.values(CASE_STUDIES).map((c) => c.figure)).toEqual(['85%', '2.3\u00d7', '2.7\u00d7', '31 of 31'])
	})

	it('links each project to a case-study page that exists', () => {
		for (const { href } of Object.values(CASE_STUDIES)) {
			expect(existsSync(fileURLToPath(new URL(`../app/[locale]${href}/page.tsx`, import.meta.url)))).toBe(true)
		}
	})
})
