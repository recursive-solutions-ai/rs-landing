import Image from "next/image"
import Link from "next/link"
import { CookieSettingsButton } from "@/components/analytics/ConsentBar"
import { SHELL } from "@/components/site/blocks"
import { COMPANY_LINE } from "@/data/company"
import { localizedPath } from "@/lib/i18n-utils"
import { FOOTER_COLUMNS, LEGAL_LINKS, type NavLink } from "./chrome-links"

const LINK = "inline-flex min-h-11 items-center rounded-sm hover:text-secondary focus-ring-dark"

function FooterLink({ link, locale }: { link: NavLink; locale: string }) {
	// Email and LinkedIn leave the site, so they take no locale and no client routing.
	if (!link.href.startsWith("/")) {
		return (
			<a href={link.href} className={LINK}>
				{link.label}
			</a>
		)
	}
	return (
		<Link href={localizedPath(link.href, locale)} className={LINK}>
			{link.label}
		</Link>
	)
}

/** 2027 site footer: logo and one line, four link columns, then the legal row. */
export function SiteFooter({ locale }: { locale: string }) {
	return (
		<footer className="border-t border-neutral-content/15 bg-neutral text-neutral-content">
			<div className={`${SHELL} pt-14 pb-6 text-sm`}>
				<div className="grid gap-10 min-[1050px]:grid-cols-[minmax(0,1fr)_auto] min-[1050px]:gap-[5vw]">
					<div>
						<Image
							src="/logo-horizontal-no-bg-with-text-light.png"
							alt="Recursive Solutions"
							width={190}
							height={36}
						/>
						<p className="mt-5 max-w-[34ch] text-base">
							{COMPANY_LINE}
						</p>
					</div>
					<nav
						aria-label="Footer"
						className="grid grid-cols-2 gap-x-5 gap-y-8 min-[700px]:grid-cols-[repeat(4,auto)] min-[700px]:justify-between min-[1050px]:gap-x-[3vw]"
					>
						{FOOTER_COLUMNS.map((column) => (
							// Contact is last and holds the long email address: full width on narrow phones.
							<div key={column.heading} className="last:max-[479.98px]:col-span-2">
								<h2 className="mb-1 text-base font-bold">{column.heading}</h2>
								<ul>
									{column.links.map((link) => (
										<li key={link.href}>
											<FooterLink link={link} locale={locale} />
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>
				</div>
				<div className="mt-10 flex flex-wrap items-center gap-x-6 border-t border-neutral-content/15 pt-4">
					{LEGAL_LINKS.map((link) => (
						<FooterLink key={link.href} link={link} locale={locale} />
					))}
					<CookieSettingsButton className={LINK} />
					<p className="py-3">&copy; Recursive Solutions</p>
				</div>
			</div>
		</footer>
	)
}
