import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { contactFormMode } from './contact-form-mode'

describe('contactFormMode', () => {
	beforeEach(() => {
		vi.spyOn(console, 'error').mockImplementation(() => {})
	})
	afterEach(() => {
		vi.restoreAllMocks()
	})

	it('logs an error when a production build cannot tell where it runs, and does not send', () => {
		expect(contactFormMode({ NODE_ENV: 'production' })).toBe('demo')
		expect(console.error).toHaveBeenCalledWith(expect.stringMatching(/VERCEL_ENV is not set.*NOT sending/))
	})

	it.each([
		['production', { NODE_ENV: 'production', VERCEL_ENV: 'production' }],
		['a preview', { NODE_ENV: 'production', VERCEL_ENV: 'preview' }],
		['the override', { NODE_ENV: 'production', CONTACT_FORM_MODE: 'live' }],
		['the development server', { NODE_ENV: 'development' }],
	])('logs nothing on %s', (_name, env) => {
		contactFormMode(env)
		expect(console.error).not.toHaveBeenCalled()
	})

	it.each([
		['Vercel production', { VERCEL_ENV: 'production' }, 'live'],
		['a Vercel preview', { VERCEL_ENV: 'preview' }, 'demo'],
		['Vercel development', { VERCEL_ENV: 'development' }, 'demo'],
		['a local machine', {}, 'demo'],
		// A local production build is still not the live site.
		['a local production build', { NODE_ENV: 'production' }, 'demo'],
		['a preview with a blank override', { VERCEL_ENV: 'preview', CONTACT_FORM_MODE: '  ' }, 'demo'],
		['a preview with the override', { VERCEL_ENV: 'preview', CONTACT_FORM_MODE: 'live' }, 'live'],
	])('on %s', (_name, env, mode) => {
		expect(contactFormMode(env)).toBe(mode)
	})

	it.each(['Live', 'demo', 'preview', 'true', 'off'])('refuses the value "%s", in production too', (value) => {
		for (const VERCEL_ENV of ['production', 'preview', undefined]) {
			expect(() => contactFormMode({ VERCEL_ENV, CONTACT_FORM_MODE: value })).toThrow(/CONTACT_FORM_MODE/)
		}
	})
})
