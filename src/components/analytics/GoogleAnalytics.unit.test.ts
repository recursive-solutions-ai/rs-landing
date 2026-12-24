import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { analyticsScript, applyChoice, sendOnceApproved, startAnalytics, trackEvent } from './GoogleAnalytics'

type FakeWindow = { dataLayer?: IArguments[]; [key: string]: unknown }

describe('startAnalytics', () => {
	let fake: FakeWindow
	const sent = () => (fake.dataLayer ?? []).map((entry) => [...entry])

	beforeEach(() => {
		fake = {}
		vi.stubGlobal('window', fake)
	})
	afterEach(() => vi.unstubAllGlobals())

	it('sends nothing before it is called', () => {
		trackEvent('contact_view')
		expect(sent()).toEqual([])
	})

	it('configures Google before the event, in the form Google reads', () => {
		startAnalytics('G-TEST')
		trackEvent('contact_view')
		expect(sent()).toEqual([['js', expect.any(Date)], ['config', 'G-TEST'], ['event', 'contact_view', undefined]])
		expect(Object.prototype.toString.call(fake.dataLayer![0])).toBe('[object Arguments]')
	})

	it('configures only once, and lifts the off switch when a visitor approves again', () => {
		startAnalytics('G-TEST')
		fake['ga-disable-G-TEST'] = true
		startAnalytics('G-TEST')
		expect(sent().filter(([command]) => command === 'config')).toHaveLength(1)
		expect(fake['ga-disable-G-TEST']).toBe(false)
	})
})

describe('analyticsScript', () => {
	it('is Google\'s script after approval only', () => {
		expect(analyticsScript(true, 'G-TEST')).toBe('https://www.googletagmanager.com/gtag/js?id=G-TEST')
		expect(analyticsScript(false, 'G-TEST')).toBeNull()
		expect(analyticsScript(null, 'G-TEST')).toBeNull()
	})
})

describe('what a choice does in the page', () => {
	let fake: FakeWindow
	let cookieWrites: string[]
	let session: Map<string, string>
	const events = () => (fake.dataLayer ?? []).map((entry) => [...entry]).filter(([command]) => command === 'event')

	beforeEach(() => {
		fake = {}
		cookieWrites = []
		session = new Map([['rs_contact_session', 'an-id'], ['other', 'kept']])
		vi.stubGlobal('window', fake)
		vi.stubGlobal('location', { hostname: 'example.com' })
		vi.stubGlobal('document', { get cookie() { return '_ga=GA1.1; other=1' }, set cookie(write: string) { cookieWrites.push(write) } })
		vi.stubGlobal('sessionStorage', { removeItem: (key: string) => void session.delete(key) })
	})
	afterEach(() => vi.unstubAllGlobals())

	it('no approval: Google is switched off, its cookies and the click ID are deleted, nothing starts', () => {
		applyChoice(true, 'G-TEST')
		expect(fake['ga-disable-G-TEST']).toBe(false)
		applyChoice(false, 'G-TEST')
		expect(fake['ga-disable-G-TEST']).toBe(true)
		expect(cookieWrites).toContain('_ga=; path=/; max-age=0')
		expect(cookieWrites.every((write) => write.startsWith('_ga='))).toBe(true)
		expect([...session.keys()]).toEqual(['other'])
	})

	it('approval starts analytics and deletes nothing', () => {
		applyChoice(true, 'G-TEST')
		expect(fake.dataLayer).toHaveLength(2)
		expect(cookieWrites).toEqual([])
		expect(session.size).toBe(2)
	})

	it('nothing happens before the choice is read', () => {
		applyChoice(null, 'G-TEST')
		expect([fake, cookieWrites, session.size]).toEqual([{}, [], 2])
	})

	it('still deletes the cookies when the browser blocks storage', () => {
		vi.stubGlobal('sessionStorage', { removeItem: () => { throw new Error('SecurityError') } })
		applyChoice(false, 'G-TEST')
		expect(cookieWrites).not.toEqual([])
	})

	it('a page view waits for approval and is sent once, whatever is chosen afterward', () => {
		const send = sendOnceApproved('contact_view', 'G-TEST')
		send(null)
		send(false)
		expect(fake).toEqual({})
		send(true)
		expect(events()).toEqual([['event', 'contact_view', undefined]])
		send(false)
		send(true)
		expect(events()).toHaveLength(1)
	})
})
