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

	it('gives Kyle initials and no bio until his arrive', () => {
		const kyle = TEAM.find((p) => p.name === 'Kyle')
		expect(kyle).toMatchObject({ initials: 'KS' })
		expect(kyle?.photo).toBeUndefined()
		expect(kyle?.bio).toBeUndefined()
	})
})
