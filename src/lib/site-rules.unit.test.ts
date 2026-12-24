import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

// Keeps retired wording off the site. It reads the text a page can show (string
// literals and JSX text, never comments or code) in every source file, and all
// of `llms.txt`. Published blog posts live in the database and are not covered.

const RULES = {
	'no Lucy': /\blucy\b/i,
	// A change between two results ("518 → 592", "3 of 10 → all") is data, not a link.
	'no arrows on links': /[←↗➔➜]|(?<!\d )→|→(?! (?:~?\d|all\b))/,
	'no booking a call': /\bbook a (?:call|consult)/i,
	'no placeholder links': /\/coming-soon\b/,
	'no hours-saved figure': /\b14[\s-]?(?:hrs?|hours?)\b/i,
	// Any dash that is not a hyphen or an en dash, written as itself or as an HTML entity.
	'no em dashes': /(?![-‐‑–])\p{Dash_Punctuation}|&(?!n)[a-z]+dash;/u,
} as const
type Rule = keyof typeof RULES

/** The only places a rule does not hold. Each must still be needed, or the second test fails. */
const ALLOWED: ReadonlyArray<{ file: string; rule: Rule }> = [
	// "Google connected accounts and Lucy" is a legal disclosure that has to name the product (spec, Departures 1).
	{ file: 'src/app/[locale]/privacy/page.tsx', rule: 'no Lucy' },
	// The old addresses that redirect.
	{ file: 'src/proxy.ts', rule: 'no Lucy' },
	// Server log lines, for us. No visitor sees them.
	{ file: 'src/lib/forms-server.ts', rule: 'no Lucy' },
	{ file: 'src/lib/env.ts', rule: 'no em dashes' },
]

const ROOT = fileURLToPath(new URL('../..', import.meta.url))

/** The text in a source file that could reach a page. Import paths are not text. */
function textIn(source: string): string[] {
	const found: string[] = []
	const visit = (node: ts.Node) => {
		if (ts.isImportDeclaration(node)) return
		if (ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
			// `text` has escapes such as \u2192 decoded.
			found.push(node.text)
		}
		ts.forEachChild(node, visit)
	}
	visit(ts.createSourceFile('page.tsx', source, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX))
	return found
}

const ENTITIES: Readonly<Record<string, string>> = { nbsp: ' ', rarr: '→', larr: '←' }

/** The text as a browser shows it: entities decoded, and line breaks and runs of spaces read as one space. */
const asShown = (text: string) =>
	text
		.replace(/&#(?:x([\da-f]+)|(\d+));/gi, (_, hex, decimal) => String.fromCodePoint(hex ? parseInt(hex, 16) : Number(decimal)))
		.replace(/&(\w+);/g, (entity, name) => ENTITIES[name] ?? entity)
		.replace(/\s+/g, ' ')

const brokenRules = (texts: string[]) =>
	texts.map(asShown).flatMap((text) => (Object.keys(RULES) as Rule[]).filter((rule) => RULES[rule].test(text)).map((rule) => ({ rule, text })))

const sources = readdirSync(join(ROOT, 'src'), { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name) && !entry.name.includes('.test.'))
	.map((entry) => relative(ROOT, join(entry.parentPath, entry.name)))
	// The French dictionary is not wired up: the site is English only.
	.filter((file) => file !== 'src/i18n/dictionaries/fr.ts')

const findings = [
	...sources.flatMap((file) => brokenRules(textIn(readFileSync(join(ROOT, file), 'utf8'))).map((found) => ({ file, ...found }))),
	...brokenRules(readFileSync(join(ROOT, 'public/llms.txt'), 'utf8').split(/\n\s*\n/)).map((found) => ({ file: 'public/llms.txt', ...found })),
]
const isAllowed = (finding: { file: string; rule: Rule }) =>
	ALLOWED.some((entry) => entry.file === finding.file && entry.rule === finding.rule)

describe('site rules', () => {
	it('no page, dictionary or llms.txt carries retired wording', () => {
		expect(sources).toContain('src/i18n/dictionaries/en.ts')
		expect(sources).toContain('src/components/home/HomeSections.tsx')
		expect(findings.filter((finding) => !isAllowed(finding))).toEqual([])
	})

	it('every exception is still needed', () => {
		const unused = ALLOWED.filter(({ file, rule }) => !findings.some((finding) => finding.file === file && finding.rule === rule))
		expect(unused).toEqual([])
	})
})

describe('what the rules catch', () => {
	// The em dash rule has no sample here; its exception above is the proof that it matches.
	it.each<[Rule, string]>([
		['no Lucy', '<p>Powered by Lucy</p>'],
		['no Lucy', `const link = { href: '/how-lucy-works' }`],
		['no arrows on links', '<a href="/blog">Read the story →</a>'],
		['no arrows on links', '<a href="/blog">Top 5 →</a>'],
		['no arrows on links', '<a href="/blog">Read &rarr;</a>'],
		['no arrows on links', String.raw`const label = 'Back \u2190'`],
		['no booking a call', '<a href="/contact">Book a Consult</a>'],
		['no arrows on links', '<a href="/blog">Read &#8594;</a>'],
		['no arrows on links', '<a href="/blog">Read &#x2192;</a>'],
		['no arrows on links', '<a href="/blog">Step 2 ↗</a>'],
		['no arrows on links', '<a href="/blog">Next 5 ←</a>'],
		['no booking a call', '<Card cta="book a call" />'],
		['no booking a call', '<p>Book a\n\t\t\tcall today</p>'],
		['no booking a call', '<p>Book a&nbsp;call</p>'],
		['no placeholder links', 'const href = `/coming-soon?from=${page}`'],
		['no hours-saved figure', '<b>~14 hrs</b>'],
		['no hours-saved figure', '<p>about 14\n\t\t\thours</p>'],
		['no hours-saved figure', '<p>14&nbsp;hrs</p>'],
	])('%s: %s', (rule, source) => {
		expect(brokenRules(textIn(source)).map((found) => found.rule)).toContain(rule)
	})

	it.each([
		'// Lucy holds the form, see /coming-soon →',
		'<p>{/* Lucy */}518 → 592 clicks</p>',
		`const row = ['~7,980 → ~21,700', '3 of 10 → all', 'on-site', '2025–2026']`,
		`import { x } from './lucy'`,
	])('and what they leave alone: %s', (source) => {
		expect(brokenRules(textIn(source))).toEqual([])
	})
})
