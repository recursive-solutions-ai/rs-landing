"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { localizedPath } from "@/lib/i18n-utils"
import { NAV_LINKS, currentNavKey } from "./chrome-links"

const LOGO_RATIO = 539 / 103
const NAV_ID = "site-nav"
const MENU_ID = "site-menu-button"

// Focus ring on navy uses light turquoise (secondary); blue would not show.
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"

/**
 * 2027 site header (V5.4). Sticky and 64px tall at rest, matching the offset
 * legacy pages (how-lucy-works) reserve for a fixed header. Below 1050px the
 * nav collapses behind a "Menu" button and wraps onto its own row when open.
 */
export function SiteHeader({ locale }: { locale: string }) {
	const [open, setOpen] = useState(false)
	const menuButton = useRef<HTMLButtonElement>(null)
	const nav = useRef<HTMLElement>(null)
	const current = currentNavKey(usePathname() ?? "/", locale)

	useEffect(() => {
		if (!open) return
		nav.current?.querySelector<HTMLAnchorElement>("a")?.focus()
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return
			setOpen(false)
			menuButton.current?.focus()
		}
		document.addEventListener("keydown", onKey)
		return () => document.removeEventListener("keydown", onKey)
	}, [open])

	return (
		<header data-theme="rs-2027" className="sticky top-0 z-50 border-b border-neutral-content/15 bg-neutral text-neutral-content">
			{/* Without JS the Menu button cannot open the nav, so show the nav instead. */}
			<noscript>
				<style>{`@media (max-width:1049.98px){#${NAV_ID}{display:flex;order:9;flex-basis:100%}#${MENU_ID}{display:none}}`}</style>
			</noscript>
			<div className="mx-auto flex min-h-16 max-w-[1360px] flex-wrap items-center gap-x-1.5 px-[max(1rem,6vw)] py-2.5 min-[1050px]:py-0 min-[400px]:gap-x-3 min-[1050px]:flex-nowrap min-[1050px]:gap-x-8">
				<Link
					href={localizedPath("/", locale)}
					aria-label="Recursive Solutions home"
					className={`flex min-h-11 shrink-0 items-center rounded-sm ${FOCUS}`}
				>
					<Image
						src="/logo-horizontal-no-bg-with-text-light.png"
						alt=""
						width={Math.round(28 * LOGO_RATIO)}
						height={28}
						priority
						className="h-5 w-auto min-[400px]:h-7"
					/>
				</Link>
				<nav
					id={NAV_ID}
					ref={nav}
					aria-label="Main"
					onClick={(e) => {
						if (open && (e.target as HTMLElement).closest("a")) setOpen(false)
					}}
					className={`${
						open ? "flex" : "hidden"
					} order-last basis-full flex-wrap gap-x-5 pt-1 min-[1050px]:order-none min-[1050px]:ml-auto min-[1050px]:flex min-[1050px]:basis-auto min-[1050px]:flex-nowrap min-[1050px]:gap-x-[2vw] min-[1050px]:pt-0`}
				>
					{NAV_LINKS.map((l) => (
						<Link
							key={l.key}
							href={localizedPath(l.href, locale)}
							aria-current={current === l.key ? "page" : undefined}
							className={`inline-flex min-h-11 items-center rounded-sm text-[15px] font-bold underline-offset-[7px] hover:underline aria-[current=page]:underline ${FOCUS}`}
						>
							{l.label}
						</Link>
					))}
				</nav>
				<Link
					href={localizedPath("/contact", locale)}
					className={`ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[5px] bg-accent px-2.5 text-sm font-bold text-accent-content hover:underline min-[400px]:gap-2 min-[400px]:px-5 min-[400px]:text-[15px] min-[1050px]:ml-0 ${FOCUS}`}
				>
					Let&rsquo;s talk
					<span aria-hidden="true">&rarr;</span>
				</Link>
				<button
					type="button"
					id={MENU_ID}
					ref={menuButton}
					aria-expanded={open}
					aria-controls={NAV_ID}
					onClick={() => setOpen((o) => !o)}
					className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[5px] border border-neutral-content/40 px-2.5 text-sm min-[400px]:px-3 font-bold hover:border-neutral-content min-[1050px]:hidden ${FOCUS}`}
				>
					Menu
				</button>
			</div>
		</header>
	)
}
