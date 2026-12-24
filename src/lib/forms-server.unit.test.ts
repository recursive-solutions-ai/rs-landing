import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONTACT_FORM_ROW } from './contact-form.fixture'
import { getContactForm, getContactFormFixture, getForm } from './forms-server'

const execute = vi.hoisted(() => vi.fn())
vi.mock('server-only', () => ({}))
vi.mock('@growth-engine/sdk-server', () => ({ getClientDb: () => ({ $client: { execute } }) }))

const PRIVATE = /staff\.example|Fixture reply|notifyEmails|confirmationEmail|replyToEmail/
const logged = () => vi.mocked(console.error).mock.calls.concat(vi.mocked(console.warn).mock.calls).flat().join('\n')

beforeEach(() => {
	for (const name of ['BRAIN_API_URL', 'BRAIN_API_KEY', 'TURSO_DATABASE_URL', 'TURSO_AUTH_TOKEN']) vi.stubEnv(name, 'x')
	vi.spyOn(console, 'error').mockImplementation(() => {})
	vi.spyOn(console, 'warn').mockImplementation(() => {})
	execute.mockResolvedValue({ rows: [CONTACT_FORM_ROW] })
})
afterEach(() => {
	vi.unstubAllEnvs()
	vi.restoreAllMocks()
})

describe('getContactForm', () => {
	it('returns the questions in Lucy\u2019s order with the button text and success message', async () => {
		const form = await getContactForm()
		expect(form?.fields.map((f) => f.label)).toEqual([
			'Name',
			'Email',
			'Phone (optional)',
			'Business name',
			'What do you need?',
			'How did you hear about us?',
			'What\u2019s on your plate?',
		])
		expect(form?.submitLabel).toBe('Send to our team')
		expect(form?.successMessage).toBe('Thanks. Our team will read this and reply within one business day.')
	})

	it('follows a changed definition', async () => {
		const field = { name: 'budget', label: 'Budget', type: 'select', required: false, options: ['Small', 'Large'], order: 1 }
		execute.mockResolvedValue({
			rows: [
				{
					...CONTACT_FORM_ROW,
					fields: JSON.stringify([field]),
					settings: JSON.stringify({ submitButtonText: 'Go', successMessage: 'Got it.' }),
				},
			],
		})
		expect(await getContactForm()).toEqual({ fields: [field], submitLabel: 'Go', successMessage: 'Got it.' })
	})

	it.each([
		['unreadable settings', '{', /settings could not be read/],
		['no settings', null, /settings could not be read/],
		['a blank button text', JSON.stringify({ submitButtonText: ' ', successMessage: 'Got it.' }), /button text is blank/],
		['a blank success message', JSON.stringify({ submitButtonText: 'Go' }), /success message is blank/],
	])('uses our own wording and logs it with %s', async (_name, settings, reason) => {
		execute.mockResolvedValue({ rows: [{ ...CONTACT_FORM_ROW, settings }] })
		const form = await getContactForm()
		expect(form?.submitLabel).toMatch(/^(Send to our team|Go)$/)
		expect(form?.successMessage).toMatch(/^(Thanks\. Our team will read this|Got it\.)/)
		expect(logged()).toMatch(reason)
	})

	it('logs nothing when Lucy supplies the wording', async () => {
		await getContactForm()
		expect(logged()).toBe('')
	})

	it('keeps alert recipients and the reply email on the server', async () => {
		expect(CONTACT_FORM_ROW.settings).toMatch(PRIVATE)
		const form = await getContactForm()
		expect(Object.keys(form ?? {}).sort()).toEqual(['fields', 'submitLabel', 'successMessage'])
		expect(JSON.stringify(form)).not.toMatch(PRIVATE)
		// Landing pages hand this one to a browser component whole.
		expect(JSON.stringify(await getForm('contact-us'))).not.toMatch(PRIVATE)
	})

	it.each([
		['no such form', () => execute.mockResolvedValue({ rows: [] }), /No form with this slug/],
		['a database error', () => execute.mockRejectedValue(new Error('timeout')), /timeout/],
		['an archived form', () => execute.mockResolvedValue({ rows: [{ ...CONTACT_FORM_ROW, status: 'archived' }] }), /archived/],
		['unreadable fields', () => execute.mockResolvedValue({ rows: [{ ...CONTACT_FORM_ROW, fields: '{' }] }), /no readable fields/],
		// Loading needs only the database, but sending needs the Brain keys too.
		['a missing key', () => vi.stubEnv('BRAIN_API_KEY', ''), /BRAIN_API_KEY/],
	])('returns null and logs why with %s', async (_name, arrange, reason) => {
		arrange()
		expect(await getContactForm()).toBeNull()
		expect(logged()).toMatch(reason)
		expect(logged()).toContain('[contact-form] Unavailable')
	})
})

describe('getContactFormFixture', () => {
	it('works in development and never in a production build', async () => {
		vi.stubEnv('NODE_ENV', 'development')
		expect((await getContactFormFixture())?.fields).toHaveLength(7)
		vi.stubEnv('NODE_ENV', 'production')
		expect(await getContactFormFixture()).toBeNull()
	})
})
