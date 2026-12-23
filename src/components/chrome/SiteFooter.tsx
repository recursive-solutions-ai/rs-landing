import Link from "next/link"
import { SHELL } from "@/components/site/blocks"
import { localizedPath } from "@/lib/i18n-utils"
import { FOOTER_LINKS } from "./chrome-links"

const LINK =
	"inline-flex min-h-11 items-center rounded-sm hover:text-secondary focus-ring-dark"

/** 2027 site footer (V5.4): one wrapping row on navy. "Back to top" targets #top in the locale layout. */
export function SiteFooter({ locale }: { locale: string }) {
	return (
		<footer data-theme="rs-2027" className="bg-neutral text-neutral-content">
			<div className={`${SHELL} flex flex-wrap items-center gap-x-5 gap-y-1 py-5 text-sm`}>
				<strong className="mr-auto basis-full font-bold sm:basis-auto">Recursive Solutions</strong>
				<nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
					{FOOTER_LINKS.map((l) => (
						<Link key={l.label} href={localizedPath(l.href, locale)} className={LINK}>
							{l.label}
						</Link>
					))}
					<a href="#top" className={LINK}>
						Back to top
					</a>
				</nav>
			</div>
		</footer>
	)
}
