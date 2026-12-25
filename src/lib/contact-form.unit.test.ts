import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
	CONTACT_FORM_SLUG,
	HONEYPOT_FIELD,
	inputPropsOf,
	submitContactForm,
	validateContactEntries,
	type SendForm,
} from './contact-form'
import { CONTACT_FORM_ROW } from './contact-form.fixture'
import type { FormField, FormFieldType } from './forms-server'

const FIELDS = JSON.parse(CONTACT_FORM_ROW.fields) as FormField[]
const ENTRIES = {
	name: 'Ana Ruiz',
	email: 'ana@example.com',
	company: 'Ruiz Fencing',
	need: 'Not sure yet',
	source: 'Referral',
}

const field = (type: FormFieldType, extra: Partial<FormField> = {}): FormField => ({
	name: 'q',
	label: 'Question',
	type,
	required: true,
	order: 1,
	...extra,
})
const check = (f: FormField, value?: unknown) => validateContactEntries([f], value === undefined ? {} : { q: value })
const errorOf = (f: FormField, value?: unknown) => {
	const result = check(f, value)
	return result.ok ? null : result.errors.q
}

describe('validateContactEntries', () => {
	it('returns trimmed answers and leaves out blank optional ones', () => {
		expect(validateContactEntries(FIELDS, { ...ENTRIES, name: '  Ana Ruiz ', phone: ' ', message: '' })).toEqual({
			ok: true,
			data: ENTRIES,
		})
	})

	it('names every missing required answer and no optional one', () => {
		const result = validateContactEntries(FIELDS, {})
		expect(result.ok ? [] : Object.keys(result.errors).sort()).toEqual(['company', 'email', 'name', 'need', 'source'])
	})

	it('says what is missing by the name of the question', () => {
		expect(errorOf(field('text', { label: 'Name' }))).toBe('Enter your name.')
		expect(errorOf(field('text', { label: 'Business name' }))).toBe('Enter your business name.')
		expect(errorOf(field('email', { label: 'Email' }))).toBe('Enter your email address.')
		expect(errorOf(field('textarea', { label: 'What\u2019s on your plate?' }))).toBe('Fill in this answer.')
		expect(errorOf(field('text', { label: 'What kind of firm?' }))).toBe('Fill in this answer.')
	})

	it('follows a changed definition with no code change', () => {
		const changed: FormField[] = [
			field('text', { name: 'firm_type', label: 'What kind of firm?' }),
			field('select', { name: 'budget', label: 'Budget', options: ['Small', 'Large'], order: 2 }),
		]
		expect(validateContactEntries(changed, { firm_type: 'Law', budget: 'Large', ...ENTRIES })).toEqual({
			ok: true,
			data: { firm_type: 'Law', budget: 'Large' },
		})
		expect(validateContactEntries(changed, ENTRIES)).toMatchObject({
			ok: false,
			errors: { firm_type: expect.any(String), budget: expect.any(String) },
		})
	})

	it.each<[FormFieldType, unknown, unknown]>([
		['text', 'Ana', 'Ana'],
		['textarea', 'Line one\nLine two', 'Line one\nLine two'],
		['tel', '(619) 555-0100', '(619) 555-0100'],
		['email', ' ana@example.com ', 'ana@example.com'],
		['url', 'https://example.com', 'https://example.com'],
		['number', '12.5', 12.5],
		['number', '0', 0],
		['checkbox', 'on', true],
	])('accepts a %s answer', (type, raw, clean) => {
		expect(check(field(type), raw)).toEqual({ ok: true, data: { q: clean } })
	})

	it.each<FormFieldType>(['text', 'textarea', 'tel', 'email', 'url', 'number', 'select', 'checkbox'])(
		'handles an unanswered %s field, required and optional',
		(type) => {
			const options = type === 'select' ? ['A'] : undefined
			expect(errorOf(field(type, { options }))).toBeTruthy()
			expect(check(field(type, { options, required: false }))).toEqual({
				ok: true,
				data: type === 'checkbox' ? { q: false } : {},
			})
		},
	)

	it.each<[FormFieldType, string]>([
		['email', 'ana@'],
		['email', 'ana example.com'],
		['url', 'example.com'],
		['url', 'javascript:alert(1)'],
		['number', 'twelve'],
	])('rejects a malformed %s, even when it is optional', (type, raw) => {
		expect(errorOf(field(type), raw)).toMatch(/^Enter a/)
		expect(errorOf(field(type, { required: false }), raw)).toMatch(/^Enter a/)
	})

	it('accepts only the listed choices, exactly as Lucy wrote them', () => {
		const select = field('select', { options: ['Referral', 'Other '] })
		expect(check(select, 'Other ')).toEqual({ ok: true, data: { q: 'Other ' } })
		expect(errorOf(select, 'Billboard')).toBe('Choose an option from the list.')
	})

	it('treats a drop-down with no choices as a text box, so the form can still be sent', () => {
		expect(check(field('select', { options: [] }), 'Anything')).toEqual({ ok: true, data: { q: 'Anything' } })
	})
})

describe('inputPropsOf', () => {
	it('lets a browser fill in the name and the business name', () => {
		expect(inputPropsOf(field('text', { name: 'full_name' }))).toEqual({ type: 'text', autoComplete: 'name' })
		expect(inputPropsOf(field('text', { name: 'company_name' }))).toEqual({ type: 'text', autoComplete: 'organization' })
	})

	// A browser hands over "" for text it cannot read in a number input, so "10-15" would pass as unanswered.
	it('shows a number question as a text input, so an unreadable number reaches the check', () => {
		expect(inputPropsOf(field('number'))).toMatchObject({ type: 'text', inputMode: 'decimal' })
		expect(errorOf(field('number', { required: false }), '10-15')).toBe('Enter a number.')
	})

	it('keeps the matching input type for the others', () => {
		for (const type of ['text', 'email', 'tel', 'url'] as const) expect(inputPropsOf(field(type)).type).toBe(type)
		expect(inputPropsOf(field('select')).type).toBe('text')
	})
})

describe('submitContactForm', () => {
	const accept = () => vi.fn<SendForm>(async () => ({ ok: true }))

	beforeEach(() => {
		vi.spyOn(console, 'error').mockImplementation(() => {})
		vi.spyOn(console, 'warn').mockImplementation(() => {})
	})
	afterEach(() => {
		vi.restoreAllMocks()
	})

	it('sends the clean answers once in live mode, without the spam field', async () => {
		const send = accept()
		const raw = { ...ENTRIES, phone: '', [HONEYPOT_FIELD]: '', extra: 'x' }
		expect(await submitContactForm(FIELDS, raw, { mode: 'live', send })).toEqual({ status: 'success' })
		expect(send.mock.calls).toEqual([[CONTACT_FORM_SLUG, ENTRIES]])
	})

	it('reports a failure when the form is not accepted or sending throws', async () => {
		const refused = vi.fn<SendForm>(async () => ({ ok: false, error: 'Request failed with status 500' }))
		const thrown = vi.fn<SendForm>(async () => {
			throw new Error('offline')
		})
		for (const send of [refused, thrown]) {
			expect(await submitContactForm(FIELDS, ENTRIES, { mode: 'live', send })).toEqual({ status: 'failure' })
			expect(send).toHaveBeenCalledOnce()
		}
		expect(console.error).toHaveBeenCalledTimes(2)
	})

	it.each(['live', 'demo'] as const)('sends nothing while an answer is invalid (%s)', async (mode) => {
		const send = accept()
		expect(await submitContactForm(FIELDS, { ...ENTRIES, email: 'ana@' }, { mode, send })).toEqual({
			status: 'invalid',
			errors: { email: expect.stringContaining('valid email') },
		})
		expect(send).not.toHaveBeenCalled()
	})

	it('sends nothing in demo mode, and fails for an email at fail.test', async () => {
		const send = accept()
		const submit = (email: string) => submitContactForm(FIELDS, { ...ENTRIES, email }, { mode: 'demo', send })
		expect(await submit('ana@example.com')).toEqual({ status: 'success' })
		expect(await submit('ana@fail.test')).toEqual({ status: 'failure' })
		expect(await submit('Ana@FAIL.TEST')).toEqual({ status: 'failure' })
		expect(send).not.toHaveBeenCalled()
	})

	it('sends an email at fail.test like any other in live mode', async () => {
		const send = accept()
		await submitContactForm(FIELDS, { ...ENTRIES, email: 'ana@fail.test' }, { mode: 'live', send })
		expect(send).toHaveBeenCalledOnce()
	})

	it.each(['live', 'demo'] as const)('tells a bot it worked and sends nothing (%s)', async (mode) => {
		const send = accept()
		for (const entries of [ENTRIES, {}, { email: 'not-an-email' }]) {
			const raw = { ...entries, [HONEYPOT_FIELD]: 'https://spam.example' }
			expect(await submitContactForm(FIELDS, raw, { mode, send })).toEqual({ status: 'success' })
		}
		expect(send).not.toHaveBeenCalled()
		expect(console.warn).toHaveBeenCalledTimes(3)
		expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('spam field was filled'))
	})

	it('gives the spam field a name browser autofill does not look for', () => {
		expect(HONEYPOT_FIELD).not.toMatch(/company|organi|web|site|url|name|mail|phone|tel|address|city|zip|country/i)
	})
})
