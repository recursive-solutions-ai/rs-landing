import Image from "next/image"
import { TEAM, type TeamMember } from "@/data/team"
import { H3_SMALL } from "./blocks"

/** A round photo, or initials until there is one. The name always sits beside it, so it has no alt text. */
function TeamPhoto({ person }: { person: TeamMember }) {
	return person.photo ? (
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
	)
}

/** One person: photo over the first name and role. */
export function TeamPortrait({ person }: { person: TeamMember }) {
	return (
		<div className="flex min-w-0 flex-col items-center text-center">
			<TeamPhoto person={person} />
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

/** The whole team with full names and bios, two by two at every width; the photo moves beside the text from 1100px. */
export function TeamProfiles() {
	return (
		<ul className="grid grid-cols-2 gap-x-[clamp(1.25rem,5vw,5rem)] gap-y-14">
			{TEAM.map((person) => (
				<li
					key={person.name}
					className="grid min-w-0 content-start gap-5 min-[1100px]:grid-cols-[180px_1fr] min-[1100px]:gap-7"
				>
					<TeamPhoto person={person} />
					<div className="min-w-0">
						<h2 className={`${H3_SMALL} max-[359.98px]:text-xl`}>{person.fullName}</h2>
						<p className="mt-1 font-bold text-primary">{person.role}</p>
						{person.bio ? <p className="mt-3 max-w-[52ch]">{person.bio}</p> : null}
					</div>
				</li>
			))}
		</ul>
	)
}
