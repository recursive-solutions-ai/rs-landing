import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONSENT_KEY } from '@/lib/analytics-consent'

describe('the saved cookie choice', () => {
	let saved: Map<string, string>
	let full: boolean
	let blocked: boolean
	let page: EventTarget
	let cookies: Map<string, string>
	let store: typeof import('./consent-store')

	beforeEach(async () => {
		saved = new Map()
		full = blocked = false
		page = new EventTarget()
		const allowed = () => {
			if (blocked) throw new Error('SecurityError')
		}
		vi.stubGlobal('window', page)
		cookies = new Map()
		vi.stubGlobal('document', {
			get cookie() {
				return [...cookies].map(([name, value]) => `${name}=${value}`).join('; ')
			},
			set cookie(write: string) {
				const [pair, ...attributes] = write.split('; ')
				const [name, value] = pair.split('=')
				if (attributes.includes('max-age=0')) cookies.delete(name)
				else cookies.set(name, value)
			},
		})
		vi.stubGlobal('localStorage', {
			getItem: (key: string) => (allowed(), saved.get(key) ?? null),
			setItem: (key: string, value: string) => {
				allowed()
				if (full) throw new Error('QuotaExceededError')
				saved.set(key, value)
			},
			removeItem: (key: string) => (allowed(), void saved.delete(key)),
		})
		vi.spyOn(console, 'warn').mockImplementation(() => {})
		// The store remembers a choice the browser would not save, so each test gets a new one.
		vi.resetModules()
		store = await import('./consent-store')
	})
	afterEach(() => {
		vi.unstubAllGlobals()
		vi.restoreAllMocks()
	})

	/** What another tab's change looks like here. */
	const otherTab = (value: string | null) => {
		if (value === null) saved.delete(CONSENT_KEY)
		else saved.set(CONSENT_KEY, value)
		page.dispatchEvent(Object.assign(new Event('storage'), { key: CONSENT_KEY }))
	}

	it('is nothing until the visitor chooses, then what they chose last', () => {
		expect(store.readChoice()).toBeNull()
		store.chooseConsent('all')
		expect([store.readChoice(), saved.get(CONSENT_KEY)]).toEqual(['all', 'all'])
		store.chooseConsent('essential')
		expect([store.readChoice(), saved.get(CONSENT_KEY)]).toEqual(['essential', 'essential'])
	})

	it('does not keep an old "all" when the browser cannot save the withdrawal', () => {
		store.chooseConsent('all')
		full = true
		store.chooseConsent('essential')
		expect(store.readChoice()).toBe('essential')
		expect(saved.has(CONSENT_KEY)).toBe(false)
		expect(console.warn).toHaveBeenCalledOnce()
	})

	it('keeps an opt-out on the next page when storage is full, until the visitor chooses again', async () => {
		const nextPage = async () => {
			vi.resetModules()
			store = await import('./consent-store')
		}
		full = true
		store.chooseConsent('essential')
		await nextPage()
		expect(store.readChoice()).toBe('essential')

		store.chooseConsent('all')
		await nextPage()
		expect(store.readChoice()).toBeNull()

		store.chooseConsent('essential')
		full = false
		store.chooseConsent('all')
		await nextPage()
		expect(store.readChoice()).toBe('all')
		expect(cookies.size).toBe(0)
	})

	it('reads as opted out when storage is blocked, and holds a choice for this page view', () => {
		blocked = true
		expect(store.readChoice()).toBe('essential')
		store.chooseConsent('all')
		expect(store.readChoice()).toBe('all')
		store.chooseConsent('essential')
		expect(store.readChoice()).toBe('essential')
	})

	it('tells the page about a choice made here or in another tab, until it stops listening', () => {
		const listener = vi.fn()
		const stop = store.subscribe(listener)
		store.chooseConsent('all')
		otherTab('essential')
		expect(listener).toHaveBeenCalledTimes(2)
		expect(store.readChoice()).toBe('essential')
		stop()
		otherTab('all')
		store.chooseConsent('all')
		expect(listener).toHaveBeenCalledTimes(2)
	})

	it('lets a withdrawal in another tab replace an approval this tab could not save', () => {
		store.subscribe(() => {})
		full = true
		store.chooseConsent('all')
		otherTab('essential')
		expect(store.readChoice()).toBe('essential')
	})
})
