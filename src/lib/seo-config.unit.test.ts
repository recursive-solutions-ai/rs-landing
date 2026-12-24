import { describe, expect, it } from 'vitest'
import { COMPANY_LINE } from '@/data/company'
import { TEAM } from '@/data/team'
import { organizationLd, websiteLd } from './seo-config'

describe('organizationLd', () => {
	it('lists everyone on the team, with the roles the site shows', () => {
		expect(organizationLd().employee).toEqual([
			{ '@type': 'Person', name: 'Jake Johnson', jobTitle: 'Strategy' },
			{ '@type': 'Person', name: 'Luc Harrington', jobTitle: 'Operations' },
			{ '@type': 'Person', name: 'Denis Duvauchelle', jobTitle: 'Technology' },
			{ '@type': 'Person', name: 'Kyle Storm', jobTitle: 'Engineering' },
		])
		expect(organizationLd().employee).toHaveLength(TEAM.length)
	})

	it('names Jake, Luc and Denis as founders, and not Kyle', () => {
		expect(organizationLd().founder).toEqual([
			{ '@type': 'Person', name: 'Jake Johnson', jobTitle: 'Strategy' },
			{ '@type': 'Person', name: 'Luc Harrington', jobTitle: 'Operations' },
			{ '@type': 'Person', name: 'Denis Duvauchelle', jobTitle: 'Technology' },
		])
	})

	it('describes the company with the line on the homepage', () => {
		expect(COMPANY_LINE).toBe('We help owners launch, grow and set up the systems that keep work moving.')
		expect([organizationLd().description, websiteLd().description]).toEqual([COMPANY_LINE, COMPANY_LINE])
	})
})
