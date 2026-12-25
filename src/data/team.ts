/** The team, in display order. The only place names, roles, bios and photos are written. */
export type TeamMember = {
	/** First name, as shown beside a photo. */
	name: string
	fullName: string
	role: string
	/** Named as a founder in the structured data. Jake, Luc and Denis are; Kyle is not (Kyle, 2026-12-24). */
	founder?: true
	/** Absent until the person has supplied one; never invented. */
	bio?: string
} & (
	| { photo: string; initials?: undefined }
	/** Shown in a circle until a photo arrives. */
	| { photo?: undefined; initials: string }
)

export const TEAM: readonly TeamMember[] = [
	{
		name: 'Jake',
		fullName: 'Jake Johnson',
		role: 'Strategy',
		founder: true,
		bio: 'Jake runs operations at Roadmap Tax, a San Diego tax strategy firm, and built Recursive from what worked there. He works directly with owners to find what’s actually slowing the business down, and defines the fix before anyone talks about software.',
		photo: '/2027/team/jake.jpg',
	},
	{
		name: 'Luc',
		fullName: 'Luc Harrington',
		role: 'Operations',
		founder: true,
		bio: 'Luc has spent his career making businesses run better. He turns complicated technology into simple, practical tools that teams actually use.',
		photo: '/2027/team/luc.jpg',
	},
	{
		name: 'Denis',
		fullName: 'Denis Duvauchelle',
		role: 'Technology',
		founder: true,
		bio: 'Denis is the builder. He designs and develops the systems behind our work, made for real businesses. He’s also a co‑founder of LiveCase, an education platform.',
		photo: '/2027/team/denis.jpg',
	},
	{
		name: 'Kyle',
		fullName: 'Kyle Storm',
		role: 'Engineering',
		// Stands in until Kyle writes his own. His photo goes here too: `photo: '/2027/team/kyle.jpg'` in place of `initials`.
		bio: 'Kyle builds and launches the websites and applications our clients use every day.',
		initials: 'KS',
	},
]
