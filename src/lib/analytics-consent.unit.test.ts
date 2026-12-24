import { describe, expect, it } from 'vitest'
import { consentState, expireAnalyticsCookies } from './analytics-consent'

const state = (stored: string | null | undefined, reopened = false, measurementId: string | undefined = 'G-TEST') =>
	consentState({ measurementId, stored, reopened })

describe('consentState', () => {
	it('keeps analytics off and shows the bar until the visitor chooses', () => {
		expect(state(null)).toEqual({ analytics: false, barOpen: true })
	})

	it('"Approve all" turns analytics on, "Essential only" keeps it off, and both close the bar', () => {
		expect(state('all')).toEqual({ analytics: true, barOpen: false })
		expect(state('essential')).toEqual({ analytics: false, barOpen: false })
	})

	it('Cookie settings reopens the bar without changing the choice', () => {
		expect(state('all', true)).toEqual({ analytics: true, barOpen: true })
		expect(state('essential', true)).toEqual({ analytics: false, barOpen: true })
	})

	it('asks again, with analytics off, when the saved value is not one it knows', () => {
		for (const stored of ['', 'ALL', 'true', 'granted']) expect(state(stored)).toEqual({ analytics: false, barOpen: true })
	})

	// Not "off": off deletes the cookies of a visitor who said yes, on every page load.
	it('decides nothing before the choice is read', () => {
		expect(state(undefined)).toEqual({ analytics: null, barOpen: false })
	})

	it('has nothing to ask without an analytics ID, whatever is saved', () => {
		for (const id of [undefined, '']) {
			for (const stored of [null, 'all', 'essential']) {
				expect(consentState({ measurementId: id, stored, reopened: true })).toEqual({ analytics: null, barOpen: false })
			}
		}
	})
})

describe('expireAnalyticsCookies', () => {
	it('expires each _ga cookie on the host and every parent domain', () => {
		expect(expireAnalyticsCookies('_ga=GA1.1.1.2; ge-locale=en; _ga_ABC123=GS1.1', 'www.example.com')).toEqual([
			'_ga=; path=/; max-age=0',
			'_ga=; path=/; max-age=0; domain=www.example.com',
			'_ga=; path=/; max-age=0; domain=example.com',
			'_ga=; path=/; max-age=0; domain=com',
			'_ga_ABC123=; path=/; max-age=0',
			'_ga_ABC123=; path=/; max-age=0; domain=www.example.com',
			'_ga_ABC123=; path=/; max-age=0; domain=example.com',
			'_ga_ABC123=; path=/; max-age=0; domain=com',
		])
	})

	it('leaves every other cookie alone', () => {
		expect(expireAnalyticsCookies('', 'www.example.com')).toEqual([])
		expect(expireAnalyticsCookies('ge-locale=en; _gat=1; my_ga=2; _gallery=3', 'www.example.com')).toEqual([])
	})
})
