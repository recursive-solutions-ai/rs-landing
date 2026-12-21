import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import {
	CONTACT_SERVICE_OPTIONS,
	HELP_ME_CHOOSE,
	HONEYPOT_FIELD,
	INQUIRY_MODE_ENV,
	contactContextFromParams,
	inquiryModeFromEnv,
	legacyHashTarget,
	submitInquiry,
	validateInquiry,
	type InquiryKind,
} from './inquiry'

const VALID: Record<InquiryKind, Record<string, string>> = {
	contact: {
		service: 'grow/outreach',
		business: 'Fence installation',
		email: 'owner@example.com',
		name: 'Pat Doe',
		request: 'We lose track of quotes after the site visit.',
	},
	'referral-review': {
		email: 'owner@example.com',
		website: 'https://example.com',
		service: 'Retirement planning',
	},
	'estimate-follow-up': {
		email: 'owner@example.com',
		quote: 'Fence installation',
		decisionTime: 'About a week',
		replyOwner: 'The estimator',
	},
}

const REQUIRED: Record<InquiryKind, string[]> = {
	contact: ['business', 'email', 'request'],
	'referral-review': ['email', 'website', 'service'],
	'estimate-follow-up': ['email', 'quote', 'decisionTime', 'replyOwner'],
}

const KINDS = Object.keys(VALID) as InquiryKind[]

function without(input: Record<string, string>, field: string) {
	const copy = { ...input }
	delete copy[field]
	return copy
}

describe('validateInquiry', () => {
	describe.each(KINDS)('%s', (kind) => {
		it('passes valid input and returns trimmed clean data', () => {
			const raw = Object.fromEntries(Object.entries(VALID[kind]).map(([k, v]) => [k, `  ${v} `]))
			const result = validateInquiry(kind, raw)
			expect(result).toEqual({ ok: true, data: VALID[kind] })
		})

		it.each(REQUIRED[kind])('reports a missing %s against that field', (field) => {
			for (const raw of [without(VALID[kind], field), { ...VALID[kind], [field]: '   ' }]) {
				const result = validateInquiry(kind, raw)
				expect(result.ok).toBe(false)
				if (result.ok) return
				expect(Object.keys(result.errors)).toEqual([field])
				expect((result.errors as Record<string, string>)[field]).toMatch(/^[A-Z].+\.$/)
			}
		})

		it('reports every missing required field at once', () => {
			const result = validateInquiry(kind, {})
			expect(result.ok).toBe(false)
			if (result.ok) return
			expect(Object.keys(result.errors).sort()).toEqual([...REQUIRED[kind]].sort())
		})

		it.each(['not-an-email', 'owner@', '@example.com', 'owner example.com'])('rejects the email %s', (email) => {
			const result = validateInquiry(kind, { ...VALID[kind], email })
			expect(result).toEqual({ ok: false, errors: { email: 'Enter a valid email address, like name@example.com.' } })
		})

		it('ignores fields the kind does not define', () => {
			const result = validateInquiry(kind, { ...VALID[kind], extra: 'x' })
			expect(result).toEqual({ ok: true, data: VALID[kind] })
		})
	})

	it('lets the contact form omit its optional name and service', () => {
		const raw = without(without(VALID.contact, 'name'), 'service')
		const expected = { ok: true, data: { ...raw, service: HELP_ME_CHOOSE } }
		expect(validateInquiry('contact', raw)).toEqual(expected)
		expect(validateInquiry('contact', { ...raw, name: '', service: '' })).toEqual(expected)
	})

	it('accepts every Contact dropdown value as the contact service', () => {
		const values = [
			...CONTACT_SERVICE_OPTIONS.map((o) => o.value),
			'industries/tax',
			'industries/advisors',
		]
		for (const service of values) {
			expect(validateInquiry('contact', { ...VALID.contact, service }).ok).toBe(true)
		}
	})

	it('rejects a contact service outside the allowlist', () => {
		const result = validateInquiry('contact', { ...VALID.contact, service: 'grow/everything' })
		expect(result).toEqual({ ok: false, errors: { service: 'Choose a service from the list.' } })
	})

	it.each(['example', 'example.com', 'javascript:alert(1)', 'ftp://example.com', 'https://'])(
		'rejects the referral website %s',
		(website) => {
			const result = validateInquiry('referral-review', { ...VALID['referral-review'], website })
			expect(result).toEqual({
				ok: false,
				errors: { website: 'Enter your full website address, like https://example.com.' },
			})
		},
	)

	it('accepts an http website address with a path', () => {
		const website = 'http://example.com/contact'
		expect(validateInquiry('referral-review', { ...VALID['referral-review'], website })).toEqual({
			ok: true,
			data: { ...VALID['referral-review'], website },
		})
	})

	it('keys errors by the kind\'s own field names', () => {
		const result = validateInquiry('estimate-follow-up', {})
		if (result.ok) throw new Error('empty input must not validate')
		expectTypeOf(result.errors).toEqualTypeOf<
			Partial<Record<'email' | 'quote' | 'decisionTime' | 'replyOwner', string>>
		>()
		expect(result.errors.decisionTime).toBe('Enter how long buyers usually take to decide.')
		expect(result.errors.replyOwner).toBe('Enter who handles replies.')
	})

	it('treats non-string values as missing rather than crashing', () => {
		const result = validateInquiry('estimate-follow-up', { ...VALID['estimate-follow-up'], quote: 42 })
		expect(result.ok).toBe(false)
		if (result.ok) return
		expect(Object.keys(result.errors)).toEqual(['quote'])
	})

	it.each(KINDS)('passes a filled honeypot in %s as a bot submission, before checking any field', (kind) => {
		const bot = { ok: true, data: { [HONEYPOT_FIELD]: 'https://spam.example' } }
		expect(validateInquiry(kind, { ...VALID[kind], [HONEYPOT_FIELD]: 'https://spam.example' })).toEqual(bot)
		// Invalid or missing fields must not leak field errors back to a bot.
		expect(validateInquiry(kind, { email: 'not-an-email', [HONEYPOT_FIELD]: 'https://spam.example' })).toEqual(bot)
		expect(validateInquiry(kind, { [HONEYPOT_FIELD]: 'https://spam.example' })).toEqual(bot)
	})

	it.each(KINDS)('never puts an empty honeypot in the clean %s data', (kind) => {
		expect(validateInquiry(kind, { ...VALID[kind], [HONEYPOT_FIELD]: '' })).toEqual({ ok: true, data: VALID[kind] })
	})
})

function validData<K extends InquiryKind>(kind: K, overrides: Record<string, string> = {}) {
	const result = validateInquiry(kind, { ...VALID[kind], ...overrides })
	if (!result.ok) throw new Error(`fixture for ${kind} is invalid: ${JSON.stringify(result.errors)}`)
	return result.data
}

describe('submitInquiry', () => {
	it.each(KINDS)('preview mode reports success for %s', async (kind) => {
		await expect(submitInquiry(kind, validData(kind), 'preview')).resolves.toBe('success')
	})

	it.each(KINDS)('preview mode reports failure for a reply email ending in @fail.test (%s)', async (kind) => {
		await expect(submitInquiry(kind, validData(kind, { email: 'owner@fail.test' }), 'preview')).resolves.toBe(
			'failure',
		)
		await expect(submitInquiry(kind, validData(kind, { email: 'Owner@FAIL.TEST' }), 'preview')).resolves.toBe(
			'failure',
		)
	})

	it('does not treat fail.test inside a longer domain as the failure trigger', async () => {
		const data = validData('contact', { email: 'owner@fail.test.example.com' })
		await expect(submitInquiry('contact', data, 'preview')).resolves.toBe('success')
	})

	it.each(KINDS)('live mode refuses loudly for %s until it is wired', async (kind) => {
		await expect(submitInquiry(kind, validData(kind), 'live')).rejects.toThrow(/live.*not wired/i)
	})

	it.each(KINDS)('a filled honeypot reports success and sends nothing (%s)', async (kind) => {
		// Live mode throws on any real send, so success here proves nothing went out;
		// the @fail.test email proves the preview send path was skipped too.
		for (const raw of [
			{ ...VALID[kind], email: 'bot@fail.test', [HONEYPOT_FIELD]: 'https://spam.example' },
			{ email: 'not-an-email', [HONEYPOT_FIELD]: 'https://spam.example' },
		]) {
			const result = validateInquiry(kind, raw)
			if (!result.ok) throw new Error('a filled honeypot must validate as ok')
			await expect(submitInquiry(kind, result.data, 'live')).resolves.toBe('success')
			await expect(submitInquiry(kind, result.data, 'preview')).resolves.toBe('success')
		}
	})
})

describe('inquiryModeFromEnv', () => {
	const original = process.env[INQUIRY_MODE_ENV]

	beforeEach(() => {
		delete process.env[INQUIRY_MODE_ENV]
	})

	afterEach(() => {
		if (original === undefined) delete process.env[INQUIRY_MODE_ENV]
		else process.env[INQUIRY_MODE_ENV] = original
	})

	it('defaults to preview when the flag is unset', () => {
		expect(inquiryModeFromEnv()).toBe('preview')
	})

	it('defaults to preview when the flag is blank', () => {
		process.env[INQUIRY_MODE_ENV] = '  '
		expect(inquiryModeFromEnv()).toBe('preview')
	})

	it.each(['preview', 'live'] as const)('reads %s when set explicitly', (mode) => {
		process.env[INQUIRY_MODE_ENV] = mode
		expect(inquiryModeFromEnv()).toBe(mode)
	})

	it('throws on an unrecognized value instead of guessing', () => {
		process.env[INQUIRY_MODE_ENV] = 'Live'
		expect(() => inquiryModeFromEnv()).toThrow(INQUIRY_MODE_ENV)
	})
})

describe('contactContextFromParams', () => {
	const helpOnly = CONTACT_SERVICE_OPTIONS

	it('lists Help me choose plus the 15 Grow, Operate and Launch options, in that order', () => {
		expect(CONTACT_SERVICE_OPTIONS[0]).toEqual({ value: HELP_ME_CHOOSE, label: 'Help me choose' })
		const rest = CONTACT_SERVICE_OPTIONS.slice(1)
		expect(rest).toHaveLength(15)
		expect(rest.map((o) => o.group)).toEqual([
			...Array(5).fill('Grow'),
			...Array(6).fill('Operate'),
			...Array(4).fill('Launch'),
		])
	})

	it.each([
		['grow', 'Grow'],
		['grow/outreach', 'Lead generation & outreach'],
		['grow/search', 'Search visibility'],
		['grow/content', 'Content & publishing'],
		['grow/pipeline', 'Sales follow-up'],
		['operate', 'Operate'],
		['operate/fractional', 'Fractional operations'],
		['operate/crm', 'CRM & onboarding'],
		['operate/billing', 'Billing & administration'],
		['operate/automation', 'Workflow automation'],
		['operate/apps', 'Custom applications'],
		['launch', 'Launch'],
		['launch/brand', 'Brand & messaging'],
		['launch/websites', 'Website design'],
		['launch/setup', 'Business setup'],
	])('?service=%s preselects %s', (service, label) => {
		const context = contactContextFromParams(new URLSearchParams({ service }))
		expect(context.selected).toBe(service)
		expect(context.options).toEqual(helpOnly)
		expect(context.options.find((o) => o.value === context.selected)?.label).toBe(label)
	})

	it('accepts the Next.js searchParams object shape too', () => {
		expect(contactContextFromParams({ service: 'operate/crm' }).selected).toBe('operate/crm')
	})

	it('?industry=tax adds and selects Client intake for a tax firm', () => {
		const context = contactContextFromParams(new URLSearchParams('industry=tax'))
		expect(context.options).toEqual([
			...helpOnly,
			{ value: 'industries/tax', label: 'Client intake for a tax firm' },
		])
		expect(context.selected).toBe('industries/tax')
	})

	it('?industry=advisors adds and selects Client service for an advisory firm', () => {
		const context = contactContextFromParams({ industry: 'advisors' })
		expect(context.options).toEqual([
			...helpOnly,
			{ value: 'industries/advisors', label: 'Client service for an advisory firm' },
		])
		expect(context.selected).toBe('industries/advisors')
	})

	const fallbacks: [string, URLSearchParams | Record<string, string | string[] | undefined>][] = [
		['no parameters', new URLSearchParams()],
		['an empty service', new URLSearchParams('service=')],
		['an empty industry', new URLSearchParams('industry=')],
		['an unknown service', new URLSearchParams('service=grow/everything')],
		['an unknown industry', new URLSearchParams('industry=contractors')],
		['a differently cased service', new URLSearchParams('service=Grow')],
		['a padded service', new URLSearchParams('service=%20grow')],
		['two services', new URLSearchParams('service=grow&service=operate')],
		['a repeated identical service', new URLSearchParams('service=grow&service=grow')],
		['two services, Next.js shape', { service: ['grow', 'operate'] }],
		['a service and an industry', new URLSearchParams('service=grow&industry=tax')],
		['a script tag', new URLSearchParams({ service: '<script>alert(1)</script>' })],
		['path traversal', new URLSearchParams({ service: 'grow/../operate' })],
		['a prototype key', new URLSearchParams({ service: '__proto__' })],
		['a prototype key industry', new URLSearchParams({ industry: 'constructor' })],
		['a free-text email', new URLSearchParams({ service: 'owner@example.com' })],
		['an industry-shaped service', new URLSearchParams({ service: 'industries/tax' })],
		['an undefined Next.js value', { service: undefined }],
	]

	it.each(fallbacks)('falls back to Help me choose for %s', (_, params) => {
		expect(contactContextFromParams(params)).toEqual({ options: helpOnly, selected: HELP_ME_CHOOSE })
	})
})

describe('legacyHashTarget', () => {
	it('sends #contact to /contact', () => {
		expect(legacyHashTarget('https://www.recursive-solutions.com/#contact')).toBe('/contact')
	})

	it('keeps UTM and other attribution parameters', () => {
		const url = 'https://www.recursive-solutions.com/?utm_source=lucy&utm_medium=email&utm_campaign=jan&ref=x#contact'
		expect(legacyHashTarget(url)).toBe('/contact?utm_source=lucy&utm_medium=email&utm_campaign=jan&ref=x')
	})

	it('accepts a URL object', () => {
		expect(legacyHashTarget(new URL('https://example.com/?utm_source=a#contact'))).toBe('/contact?utm_source=a')
	})

	it('keeps a query string written after the hash (/#contact?utm_source=x)', () => {
		expect(legacyHashTarget('https://example.com/#contact?utm_source=x&utm_medium=email')).toBe(
			'/contact?utm_source=x&utm_medium=email',
		)
	})

	it('merges a query before the hash with one after it', () => {
		expect(legacyHashTarget('https://example.com/?utm_source=x#contact?utm_campaign=jan')).toBe(
			'/contact?utm_source=x&utm_campaign=jan',
		)
	})

	it('treats an empty query after the hash as none', () => {
		expect(legacyHashTarget('https://example.com/#contact?')).toBe('/contact')
	})

	it.each([
		['another hash', 'https://example.com/#final-capture'],
		['another hash with a query', 'https://example.com/#contact-us?utm_source=x'],
		['a hash that only starts with contact', 'https://example.com/#contact-us'],
		['a differently cased hash', 'https://example.com/#Contact'],
		['no hash', 'https://example.com/?utm_source=a'],
		['an empty hash', 'https://example.com/#'],
	])('returns nothing for %s', (_, url) => {
		expect(legacyHashTarget(url)).toBeNull()
	})
})
