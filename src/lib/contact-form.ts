/**
 * The contact form's rules, for whatever questions Lucy's `contact-us` form
 * holds: what the browser may see, what counts as a valid answer, and what a
 * submit does. The component only renders what these functions return.
 * Loading the definition is `getContactForm` in `forms-server.ts`.
 */
import { z } from 'zod'
import type { ContactFormMode } from './contact-form-mode'
import type { FormDefinition, FormField } from './forms-server'

export const CONTACT_FORM_SLUG = 'contact-us'

/**
 * Hidden field that people never fill. A telling name such as
 * `company_website` would let browser autofill take it for a real question and
 * fill it, so a visitor's message would be dropped as spam.
 */
export const HONEYPOT_FIELD = 'leave_blank'

/** Everything the browser receives. Nothing else in the definition leaves the server. */
export interface PublicContactForm {
	fields: FormField[]
	submitLabel: string
	successMessage: string
}

/** The browser's part of a definition. Our own wording stands in for a blank or unreadable setting; `getContactForm` logs that. */
export function toContactForm({ fields, settings }: FormDefinition): PublicContactForm {
	return {
		fields,
		submitLabel: settings?.submitButtonText?.trim() || 'Send to our team',
		successMessage:
			settings?.successMessage?.trim() || 'Thanks. Our team will read this and reply within one business day.',
	}
}

/** A drop-down with no choices could never be answered, so it is shown and checked as a text box. */
export function choicesOf(field: FormField): string[] | null {
	return field.type === 'select' && field.options?.length ? field.options : null
}

/** What a browser may fill in by itself, by Lucy's field name. */
const AUTOFILL: Readonly<Record<string, string>> = { full_name: 'name', company_name: 'organization' }

/**
 * Input attributes for a question answered in a one-line box. A number is a text
 * input: a number input turns text it cannot read into "", which would pass as
 * unanswered instead of getting an error.
 */
export function inputPropsOf({ type, name }: FormField): { type: string; inputMode?: 'decimal'; autoComplete?: string } {
	if (type === 'text' && name in AUTOFILL) return { type, autoComplete: AUTOFILL[name] }
	switch (type) {
		case 'number':
			return { type: 'text', inputMode: 'decimal' }
		case 'email':
		case 'tel':
		case 'url':
			return { type, autoComplete: type }
		default:
			return { type: 'text' }
	}
}

type Answer = string | number | boolean
type FieldResult = { value?: Answer } | { error: string }

const isEmail = (value: string) => z.string().email().safeParse(value).success

function isWebAddress(value: string): boolean {
	try {
		return ['http:', 'https:'].includes(new URL(value).protocol)
	} catch {
		return false
	}
}

/** "Name" asks for "Enter your name." A question, or a longer answer, gets a plain reminder. */
function unanswered({ type, label }: FormField): string {
	if (type === 'email') return 'Enter your email address.'
	if (type === 'textarea' || label.trim().endsWith('?')) return 'Fill in this answer.'
	return `Enter your ${label.trim().toLowerCase()}.`
}

function checkField(field: FormField, raw: unknown): FieldResult {
	if (field.type === 'checkbox') {
		const checked = raw === 'on'
		return field.required && !checked ? { error: 'Check this box to continue.' } : { value: checked }
	}

	const choices = choicesOf(field)
	const text = typeof raw === 'string' ? raw : ''
	if (text.trim() === '') {
		if (!field.required) return {}
		if (choices) return { error: 'Choose an option from the list.' }
		return { error: unanswered(field) }
	}
	// Choices are compared as Lucy wrote them, stray spaces included.
	if (choices) return choices.includes(text) ? { value: text } : { error: 'Choose an option from the list.' }

	const value = text.trim()
	switch (field.type) {
		case 'email':
			return isEmail(value) ? { value } : { error: 'Enter a valid email address, like name@example.com.' }
		case 'url':
			return isWebAddress(value) ? { value } : { error: 'Enter a full web address, like https://example.com.' }
		case 'number':
			return Number.isFinite(Number(value)) ? { value: Number(value) } : { error: 'Enter a number.' }
		default:
			return { value }
	}
}

export type ContactEntries = { ok: true; data: Record<string, Answer> } | { ok: false; errors: Record<string, string> }

/**
 * Check raw input (`Object.fromEntries(formData)`) against the definition.
 * Returns trimmed answers to the defined questions only, leaving out blank
 * optional ones, or one message per invalid field.
 */
export function validateContactEntries(fields: readonly FormField[], raw: Record<string, unknown>): ContactEntries {
	const data: Record<string, Answer> = {}
	const errors: Record<string, string> = {}
	for (const field of fields) {
		const result = checkField(field, raw[field.name])
		if ('error' in result) errors[field.name] = result.error
		else if (result.value !== undefined) data[field.name] = result.value
	}
	return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data }
}

/** The SDK's `submitForm`, or a stand-in in tests. */
export type SendForm = (slug: string, data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>

export type ContactResult =
	| { status: 'invalid'; errors: Record<string, string> }
	| { status: 'success' }
	| { status: 'failure' }

/** In `demo` mode an email at this domain fails, so reviewers can see the failure state. */
const DEMO_FAILURE_DOMAIN = '@fail.test'

/**
 * Submit raw input. A filled spam field is checked first: it reports success,
 * whatever else was entered, and sends nothing.
 */
export async function submitContactForm(
	fields: readonly FormField[],
	raw: Record<string, unknown>,
	{ mode, send }: { mode: ContactFormMode; send: SendForm },
): Promise<ContactResult> {
	if (raw[HONEYPOT_FIELD]) {
		console.warn('[contact-form] Nothing was sent: the hidden spam field was filled.')
		return { status: 'success' }
	}

	const entries = validateContactEntries(fields, raw)
	if (!entries.ok) return { status: 'invalid', errors: entries.errors }

	if (mode !== 'live') {
		const fails = fields.some(
			(f) => f.type === 'email' && String(entries.data[f.name] ?? '').toLowerCase().endsWith(DEMO_FAILURE_DOMAIN),
		)
		return { status: fails ? 'failure' : 'success' }
	}

	try {
		const result = await send(CONTACT_FORM_SLUG, entries.data)
		if (result.ok) return { status: 'success' }
		console.error('[contact-form] The form was not accepted:', result.error ?? 'no reason given')
	} catch (err) {
		console.error('[contact-form] Sending failed:', err)
	}
	return { status: 'failure' }
}
