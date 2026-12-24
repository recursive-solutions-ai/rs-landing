import { PageMessage } from "@/components/site/PageMessage"
import { TEXT_LINK } from "@/components/site/blocks"
import { defaultLocale } from "@/i18n/config"
import { localizedPath } from "@/lib/i18n-utils"
import Link from "next/link"

// Inherits the header and footer from the [locale] layout, so a bad URL still
// looks like the site.
export default function NotFound() {
	return (
		<PageMessage
			heading="This page doesn&rsquo;t exist."
			body="The link may be outdated, or the page may have moved."
			action={
				<Link href={localizedPath("/", defaultLocale)} className={TEXT_LINK.light}>
					Back to the homepage
				</Link>
			}
		/>
	)
}
