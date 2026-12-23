/** The team, in display order. The only place names, roles, bios and photos are written. */
export type TeamMember = {
	/** First name, as shown beside a photo. */
	name: string
	fullName: string
	role: string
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
		bio: 'Jake runs operations at Roadmap Tax, a San Diego tax strategy firm, and built Recursive from what worked there. He works with owners to find where the business still depends on them.',
		photo: '/jake.jpg',
	},
	{
		name: 'Luc',
		fullName: 'Luc Harrington',
		role: 'Operations',
		bio: 'Luc has spent his career making businesses run better. He turns complicated tools into something a team will use.',
		photo: '/luc.jpg',
	},
	{
		name: 'Denis',
		fullName: 'Denis Duvauchelle',
		role: 'Technology',
		bio: 'Denis designs and builds the systems behind our work.',
		photo: '/denis.jpg',
	},
	{ name: 'Kyle', fullName: 'Kyle Storm', role: 'Engineering', initials: 'KS' },
]
