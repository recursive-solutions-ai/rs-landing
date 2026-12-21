/**
 * Inquiry module: every behavioral rule for the three 2027 inquiry forms
 * (`contact`, `referral-review`, `estimate-follow-up`). Form components only
 * render what these functions return.
 *
 * Option values and field labels come from Jake's V5.4 prototype
 * (`Incoming/2026-12-17 Jake/`). Nothing here reaches Lucy or the Growth
 * Engine SDK: `live` mode refuses until the wiring ticket implements it.
 */
import { z } from 'zod'

export type InquiryKind = 'contact' | 'referral-review' | 'estimate-follow-up'
export type InquiryMode = 'preview' | 'live'
export type InquiryOutcome = 'success' | 'failure'

/** Same hidden field name as the existing forms; humans never fill it. */
export const HONEYPOT_FIELD = 'company_website'

/** Value of the Contact dropdown's default "Help me choose" option. */
export const HELP_ME_CHOOSE = ''

/** The Contact dropdown's groups, in display order. */
export const CONTACT_SERVICE_GROUPS = ['Grow', 'Operate', 'Launch'] as const

export interface ContactServiceOption {
	value: string
	label: string
	/** Dropdown group; absent for "Help me choose" and the added industry options. */
	group?: (typeof CONTACT_SERVICE_GROUPS)[number]
}

/** The Contact dropdown: "Help me choose", then the prototype's 15 options grouped Grow, Operate, Launch. */
export const CONTACT_SERVICE_OPTIONS: readonly ContactServiceOption[] = [
	{ value: HELP_ME_CHOOSE, label: 'Help me choose' },
	{ value: 'grow', label: 'Grow', group: 'Grow' },
	{ value: 'grow/outreach', label: 'Lead generation & outreach', group: 'Grow' },
	{ value: 'grow/search', label: 'Search visibility', group: 'Grow' },
	{ value: 'grow/content', label: 'Content & publishing', group: 'Grow' },
	{ value: 'grow/pipeline', label: 'Sales follow-up', group: 'Grow' },
	{ value: 'operate', label: 'Operate', group: 'Operate' },
	{ value: 'operate/fractional', label: 'Fractional operations', group: 'Operate' },
	{ value: 'operate/crm', label: 'CRM & onboarding', group: 'Operate' },
	{ value: 'operate/billing', label: 'Billing & administration', group: 'Operate' },
	{ value: 'operate/automation', label: 'Workflow automation', group: 'Operate' },
	{ value: 'operate/apps', label: 'Custom applications', group: 'Operate' },
	{ value: 'launch', label: 'Launch', group: 'Launch' },
	{ value: 'launch/brand', label: 'Brand & messaging', group: 'Launch' },
	{ value: 'launch/websites', label: 'Website design', group: 'Launch' },
	{ value: 'launch/setup', label: 'Business setup', group: 'Launch' },
]

/** Options `?industry=` adds to the dropdown (prototype values), keyed by the parameter value. */
const INDUSTRY_OPTIONS: ReadonlyMap<string, ContactServiceOption> = new Map([
	['tax', { value: 'industries/tax', label: 'Client intake for a tax firm' }],
	['advisors', { value: 'industries/advisors', label: 'Client service for an advisory firm' }],
])

// Maps, not object lookups, so keys like `__proto__` can never match.
const SERVICE_VALUES: ReadonlySet<string> = new Set(
	CONTACT_SERVICE_OPTIONS.filter((o) => o.value !== HELP_ME_CHOOSE).map((o) => o.value),
)
const CONTACT_SERVICE_VALUES = [
	HELP_ME_CHOOSE,
	...SERVICE_VALUES,
	...[...INDUSTRY_OPTIONS.values()].map((o) => o.value),
] as [string, ...string[]]

// --- Validation -------------------------------------------------------------

/** Trim strings; treat blanks and non-strings as absent so required checks catch them. */
function trimmedOrAbsent(v: unknown): string | undefined {
	return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined
}

function text(message: string) {
	return z.preprocess(trimmedOrAbsent, z.string({ required_error: message, invalid_type_error: message }))
}

function optionalText() {
	return z.preprocess(trimmedOrAbsent, z.string().optional())
}

const replyEmail = text('Enter your reply email.').pipe(
	z.string().email('Enter a valid email address, like name@example.com.'),
)

const WEBSITE_MESSAGE = 'Enter your full website address, like https://example.com.'

function isWebsite(value: string): boolean {
	try {
		const url = new URL(value)
		return (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname.includes('.')
	} catch {
		return false
	}
}

const SCHEMAS = {
	contact: z.object({
		service: z.preprocess(
			(v) => (typeof v === 'string' ? v.trim() : undefined),
			z.enum(CONTACT_SERVICE_VALUES, { errorMap: () => ({ message: 'Choose a service from the list.' }) }).default(HELP_ME_CHOOSE),
		),
		business: text('Enter your business or trade.'),
		email: replyEmail,
		name: optionalText(),
		request: text('Tell us what we could help with.'),
	}),
	'referral-review': z.object({
		email: replyEmail,
		website: text('Enter your website address.').pipe(z.string().refine(isWebsite, WEBSITE_MESSAGE)),
		service: text('Enter the service people ask about.'),
	}),
	'estimate-follow-up': z.object({
		email: replyEmail,
		quote: text('Enter what you quote.'),
		decisionTime: text('Enter how long buyers usually take to decide.'),
		replyOwner: text('Enter who handles replies.'),
	}),
}

/** Clean, trimmed data for one kind. */
export type InquiryData<K extends InquiryKind> = z.infer<(typeof SCHEMAS)[K]>

/** What validation hands a bot that filled the honeypot; `submitInquiry` reports success and sends nothing. */
export type BotInquiry = { [HONEYPOT_FIELD]: string }

/** Error message per invalid field, keyed by the kind's own field names. */
export type InquiryErrors<K extends InquiryKind> = Partial<Record<keyof InquiryData<K>, string>>

export type InquiryValidation<K extends InquiryKind> =
	| { ok: true; data: InquiryData<K> | BotInquiry }
	| { ok: false; errors: InquiryErrors<K> }

function isBot(data: object): data is BotInquiry {
	return HONEYPOT_FIELD in data
}

/**
 * Validate raw form input (e.g. `Object.fromEntries(formData)`) for one kind.
 * Returns clean, trimmed data, or one human-readable error per invalid field.
 * A filled honeypot is checked first, like the existing forms: it validates as
 * ok whatever the other fields hold, so a bot never sees field errors.
 */
export function validateInquiry<K extends InquiryKind>(kind: K, rawInput: Record<string, unknown>): InquiryValidation<K> {
	const trap = rawInput[HONEYPOT_FIELD]
	if (typeof trap === 'string' && trap !== '') return { ok: true, data: { [HONEYPOT_FIELD]: trap } }

	const result = SCHEMAS[kind].safeParse(rawInput)
	if (result.success) return { ok: true, data: result.data as InquiryData<K> }

	const errors: Record<string, string> = {}
	for (const issue of result.error.issues) {
		const field = String(issue.path[0])
		errors[field] ??= issue.message
	}
	return { ok: false, errors: errors as InquiryErrors<K> }
}

// --- Submission -------------------------------------------------------------

/** Environment flag holding the inquiry mode. Public so browser form code reads the same value. */
export const INQUIRY_MODE_ENV = 'NEXT_PUBLIC_INQUIRY_MODE'

/** The inquiry mode from the environment flag: `preview` when unset or blank; throws on anything unrecognized. */
export function inquiryModeFromEnv(): InquiryMode {
	// Referenced literally so Next.js inlines it into browser bundles.
	const raw = process.env.NEXT_PUBLIC_INQUIRY_MODE?.trim()
	if (!raw) return 'preview'
	if (raw === 'preview' || raw === 'live') return raw
	throw new Error(`${INQUIRY_MODE_ENV} must be "preview" or "live" (or unset for preview); got "${raw}".`)
}

/** Reply emails at this domain make a preview submission fail, so reviewers can see the failure state. */
const PREVIEW_FAILURE_DOMAIN = '@fail.test'

/**
 * Submit what `validateInquiry` returned. `preview` sends nothing: a reply email ending in
 * `@fail.test` reports failure, everything else success. A filled honeypot
 * reports success and sends nothing in any mode. `live` throws until wired.
 */
export async function submitInquiry<K extends InquiryKind>(
	kind: K,
	data: InquiryData<K> | BotInquiry,
	mode: InquiryMode,
): Promise<InquiryOutcome> {
	if (isBot(data)) return 'success'

	if (mode === 'live') {
		throw new Error(`Inquiry mode "live" is not wired yet (${kind}); set ${INQUIRY_MODE_ENV}=preview or leave it unset.`)
	}

	return data.email.toLowerCase().endsWith(PREVIEW_FAILURE_DOMAIN) ? 'failure' : 'success'
}

// --- Contact context and legacy links ---------------------------------------

export interface ContactContext {
	/** Dropdown options, including an added industry option when one applies. */
	options: readonly ContactServiceOption[]
	/** Value to preselect. */
	selected: string
}

type SearchParamsInput = URLSearchParams | Record<string, string | string[] | undefined>

function paramValues(params: SearchParamsInput, key: string): string[] {
	if (params instanceof URLSearchParams) return params.getAll(key)
	const value = Object.hasOwn(params, key) ? params[key] : undefined
	if (value === undefined) return []
	return Array.isArray(value) ? value : [value]
}

/**
 * The Contact dropdown context from `?service=<slug>` or `?industry=tax|advisors`.
 * Exactly one allowlisted value selects; anything else (unknown, empty,
 * repeated, or both parameters) falls back to "Help me choose".
 */
export function contactContextFromParams(searchParams: SearchParamsInput): ContactContext {
	const fallback: ContactContext = { options: CONTACT_SERVICE_OPTIONS, selected: HELP_ME_CHOOSE }
	const services = paramValues(searchParams, 'service')
	const industries = paramValues(searchParams, 'industry')
	if (services.length + industries.length !== 1) return fallback

	if (services.length === 1) {
		return SERVICE_VALUES.has(services[0]) ? { ...fallback, selected: services[0] } : fallback
	}

	const industry = INDUSTRY_OPTIONS.get(industries[0])
	if (!industry) return fallback
	return { options: [...CONTACT_SERVICE_OPTIONS, industry], selected: industry.value }
}

/**
 * Where an old `/#contact` link should go: `/contact` plus the original query
 * string; `null` for any other hash. A query written after the hash
 * (`/#contact?utm_source=x`) is kept too, appended after any real query.
 */
export function legacyHashTarget(url: string | URL): string | null {
	const parsed = new URL(url)
	const [hash, hashQuery = ''] = parsed.hash.split(/\?(.*)/s)
	if (hash !== '#contact') return null
	// Joined as raw strings so the parameters reach /contact byte for byte.
	const query = [parsed.search.slice(1), hashQuery].filter(Boolean).join('&')
	return query ? `/contact?${query}` : '/contact'
}
