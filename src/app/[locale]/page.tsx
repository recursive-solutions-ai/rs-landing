import type { Metadata } from "next"
import { socialImageMetadata } from "@/lib/social-image"
import { getLatestPosts } from "@/lib/latest-posts"
import { robotsFor } from "@/lib/page-metadata"
import { buildUrl } from "@/lib/sitemap-shared"
import { HomeSections } from "@/components/home/HomeSections"

// The page shows the newest blog posts. Without this it would be frozen at build
// time until the next deploy; same window as the blog list.
export const revalidate = 60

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
	return <HomeSections posts={await getLatestPosts(locale)} locale={locale} />
}
