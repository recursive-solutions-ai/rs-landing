import type { Metadata } from "next"
import { socialImageMetadata } from "@/lib/social-image"
import { robotsFor } from "@/lib/page-metadata"
import { buildUrl } from "@/lib/sitemap-shared"
import { HomeSections } from "@/components/home/HomeSections"

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	const title = "Recursive Solutions: Launch, Grow and Operate Your Small Business"
	const description = "We help owners launch, grow and set up the systems that keep work moving."
	const social = socialImageMetadata(title)
	return {
		...social,
		title,
		description,
		// Self-referencing: `/` for the default language, `/fr` for secondary ones.
		alternates: { canonical: buildUrl("", locale) },
		openGraph: {
			title,
			description,
			url: buildUrl("", locale),
			type: "website",
			...social.openGraph,
		},
		robots: robotsFor(""),
	}
}

export default async function HomePage({
	params,
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	return <HomeSections locale={locale} />
}
