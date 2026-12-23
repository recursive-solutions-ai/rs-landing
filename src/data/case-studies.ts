/**
 * Headline figure for each case study, in the order the Our work page lists
 * them. Every page that quotes a result reads it from here. `label` completes
 * the figure ("2.7×" + "Google search appearances").
 */
export interface CaseStudy {
	client: string
	href: string
	figure: string
	label: string
}

export const CASE_STUDIES = {
	roadmapTax: {
		client: 'Roadmap Tax',
		href: '/use-cases/roadmap-tax',
		figure: '85%',
		label: 'less in unpaid invoices',
	},
	liveCase: {
		client: 'LiveCase',
		href: '/use-cases/livecase',
		figure: '2.3\u00d7',
		label: 'Daily blog clicks from Google',
	},
	myLittleParis: {
		client: 'My Little Paris',
		href: '/use-cases/my-little-paris',
		figure: '2.7\u00d7',
		label: 'Google search appearances',
	},
	mantleTax: {
		client: 'Mantle Tax Solutions',
		href: '/use-cases/mantle-tax',
		figure: '31 of 31',
		label: 'Pages with structured firm details',
	},
} as const satisfies Record<string, CaseStudy>
