import type { Metadata } from "next"
import { socialImageMetadata } from "@/lib/social-image"
import { buildUrl } from "@/lib/sitemap-shared"
import { HomeSections } from "@/components/home/HomeSections"
import { LegacyHashRedirect } from "@/components/home/LegacyHashRedirect"

// 2027 redesign homepage: noindex and out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	const title = "Small Business Growth and Operations | Recursive Solutions"
	const description =
		"Management is time-consuming and costly. Outsource it. Our operators and engineers use AI to reach new prospects, follow up on quotes and onboard clients."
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
		robots: { index: false, follow: true },
	}
}

export default async function HomePage({
	params,
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	return (
		<>
			<LegacyHashRedirect locale={locale} />
			<HomeSections locale={locale} />
		</>
	)
}
