import { describe, expect, it } from 'vitest'
import { consentState, expireAnalyticsCookies } from './analytics-consent'

const state = (stored: string | null | undefined, { reopened = false, privacySignal = false } = {}) =>
	consentState({ measurementId: 'G-TEST', stored, privacySignal, reopened })

describe('consentState', () => {
	it('runs analytics and shows the notice on a first visit, or when the saved value is not one it knows', () => {
		for (const stored of [null, '', 'ALL', 'granted']) expect(state(stored)).toEqual({ analytics: true, bar: 'notice' })
	})

	it('closing the notice or approving keeps analytics on, "Essential only" turns it off, and none shows the bar again', () => {
		expect(state('dismissed')).toEqual({ analytics: true, bar: null })
		expect(state('all')).toEqual({ analytics: true, bar: null })
		expect(state('essential')).toEqual({ analytics: false, bar: null })
	})

	it('Cookie settings opens the two choices without changing anything', () => {
		expect(state(null, { reopened: true })).toEqual({ analytics: true, bar: 'choices' })
		expect(state('dismissed', { reopened: true })).toEqual({ analytics: true, bar: 'choices' })
		expect(state('essential', { reopened: true })).toEqual({ analytics: false, bar: 'choices' })
	})

	it('Global Privacy Control opts out quietly, unless the visitor approved', () => {
		for (const stored of [null, 'dismissed', 'essential']) expect(state(stored, { privacySignal: true })).toEqual({ analytics: false, bar: null })
		expect(state('all', { privacySignal: true })).toEqual({ analytics: true, bar: null })
	})

	// Neither on nor "off": off deletes cookies, and on would ignore a saved opt-out.
	it('decides nothing before the choice is read', () => {
		expect(state(undefined)).toEqual({ analytics: null, bar: null })
	})

	it('has nothing to say without an analytics ID, whatever is saved', () => {
		for (const id of [undefined, '']) {
			for (const stored of [null, 'all', 'essential']) {
				expect(consentState({ measurementId: id, stored, privacySignal: false, reopened: true })).toEqual({ analytics: null, bar: null })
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
