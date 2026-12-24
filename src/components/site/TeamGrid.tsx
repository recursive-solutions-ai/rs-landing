import Image from "next/image"
import { TEAM, type TeamMember } from "@/data/team"

/** One person: photo, or initials until there is one, over the name and role. */
export function TeamPortrait({ person }: { person: TeamMember }) {
	return (
		<div className="flex min-w-0 flex-col items-center text-center">
			{person.photo ? (
				<Image
					src={person.photo}
					alt=""
					width={180}
					height={180}
					sizes="180px"
					className="aspect-square w-full max-w-[180px] rounded-full object-cover"
				/>
			) : (
				<span
					aria-hidden="true"
					className="grid aspect-square w-full max-w-[180px] place-items-center rounded-full bg-primary text-4xl font-bold text-secondary"
				>
					{person.initials}
				</span>
			)}
			<p className="mt-2 font-bold leading-tight">{person.name}</p>
			<p className="text-sm">{person.role}</p>
		</div>
	)
}

/** The whole team, two by two at every width. */
export function TeamGrid() {
	return (
		<ul className="grid max-w-[440px] grid-cols-2 gap-x-6 gap-y-8">
			{TEAM.map((person) => (
				<li key={person.name} className="min-w-0">
					<TeamPortrait person={person} />
				</li>
			))}
		</ul>
	)
}
