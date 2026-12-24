import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONTACT_FORM_ROW } from './contact-form.fixture'
import { guardForms } from './forms-route'

const request = (query: string, method = 'GET') => new Request(`https://site.example/api/rs/${query}`, { method })
const SUBMIT = 'forms?action=submit&slug=contact-us'

beforeEach(() => {
	vi.stubEnv('VERCEL_ENV', 'preview')
	vi.stubEnv('CONTACT_FORM_MODE', '')
	vi.spyOn(console, 'warn').mockImplementation(() => {})
})
afterEach(() => {
	vi.unstubAllEnvs()
	vi.restoreAllMocks()
})

describe('guardForms', () => {
	it.each([
		['one form', 'forms?action=get&slug=contact-us', 'GET', CONTACT_FORM_ROW],
		['the list of forms', 'forms?action=list', 'GET', [CONTACT_FORM_ROW, { ...CONTACT_FORM_ROW, slug: 'other' }]],
		// The SDK answers these on POST as well.
		['one form over POST', 'forms?action=get&slug=contact-us', 'POST', CONTACT_FORM_ROW],
	])('removes alert recipients and the reply email from %s', async (_name, query, method, body) => {
		const response = await guardForms(async () => Response.json(body))(request(query, method))
		const text = await response.text()
		expect(text).not.toMatch(/staff\.example|Fixture reply|notifyEmails/)
		expect(text).toContain('Send to our team')
		expect(text).toContain('How did you hear about us?')
	})

	it('passes a missing form through', async () => {
		const response = await guardForms(async () => Response.json(null))(request('forms?action=get&slug=nope'))
		expect(await response.json()).toBeNull()
	})

	it('refuses a contact-form submit outside live mode without calling the SDK', async () => {
		const handle = vi.fn()
		const response = await guardForms(handle)(request(SUBMIT, 'POST'))
		expect(response.status).toBe(403)
		expect(handle).not.toHaveBeenCalled()
	})

	it.each([
		['production', { VERCEL_ENV: 'production' }],
		['a preview with the override', { CONTACT_FORM_MODE: 'live' }],
	])('lets a submit through in %s and keeps the SDK\u2019s status and headers', async (_name, env) => {
		for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value)
		const handle = async () => Response.json({ ok: true, id: '1' }, { status: 201, headers: { 'X-Form-Accepted': '0' } })
		const response = await guardForms(handle)(request(SUBMIT, 'POST'))
		expect(response.status).toBe(201)
		expect(response.headers.get('X-Form-Accepted')).toBe('0')
		expect(await response.json()).toEqual({ ok: true, id: '1' })
	})

	it('leaves other routes untouched', async () => {
		const original = Response.json({ settings: 'kept' })
		expect(await guardForms(async () => original)(request('content?type=blog'))).toBe(original)
	})
})
