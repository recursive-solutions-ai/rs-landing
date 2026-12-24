import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { TEAM } from './team'

describe('TEAM', () => {
	it('lists the four people in order with their roles', () => {
		expect(TEAM.map((p) => [p.name, p.role])).toEqual([
			['Jake', 'Strategy'],
			['Luc', 'Operations'],
			['Denis', 'Technology'],
			['Kyle', 'Engineering'],
		])
	})

	it('points every photo at a file in public/', () => {
		for (const person of TEAM) {
			if (person.photo) expect(existsSync(fileURLToPath(new URL(`../../public${person.photo}`, import.meta.url)))).toBe(true)
		}
	})

	// Holds for a person still waiting on a photo or bio, and after both arrive.
	it('shows a photo or initials for everyone, and never a blank or stand-in bio', () => {
		for (const person of TEAM) {
			expect(person.photo ?? person.initials).toBeTruthy()
			if (person.bio !== undefined) {
				expect(person.bio.trim()).not.toBe('')
				expect(person.bio).not.toMatch(/needed|tbd|placeholder|coming soon|lorem/i)
			}
		}
	})
})
