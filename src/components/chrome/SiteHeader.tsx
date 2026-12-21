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
const HEADER_ID = "site-header"

/**
 * 2027 site header (V5.4). Sticky, 65px tall at rest (64px plus its border); the
 * page's scroll padding keeps anchors and focus clear of it. Below 1050px the
 * nav collapses behind a "Menu" button and wraps onto its own row when open.
 * Closed, the bar is one row down to a 275px layout width (a 290px viewport with
 * a scrollbar; 400% zoom of a 1280px window is 305px): the larger logo and button
 * sizes wait until 480px, the CTA's decorative arrow is dropped below 360px, and
 * the logo steps down to 16px high below 320px.
 */
export function SiteHeader({ locale }: { locale: string }) {
	const [open, setOpen] = useState(false)
	const menuButton = useRef<HTMLButtonElement>(null)
	const nav = useRef<HTMLElement>(null)
	const header = useRef<HTMLElement>(null)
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

	// The header is sticky, so keyboard focus scrolled to the top edge (Shift+Tab)
	// would land underneath it (WCAG 2.4.11). The root layout sets a static 65px
	// scroll padding for its resting height; this keeps it equal to the real height
	// when the header wraps or the menu opens. Clearing the inline value on unmount
	// falls back to that static baseline.
	useEffect(() => {
		const el = header.current
		if (!el) return
		const root = document.documentElement
		const observer = new ResizeObserver(() => {
			root.style.scrollPaddingTop = `${el.offsetHeight}px`
		})
		observer.observe(el)
		return () => {
			observer.disconnect()
			root.style.scrollPaddingTop = ""
		}
	}, [])

	return (
		<header id={HEADER_ID} ref={header} data-theme="rs-2027" className="sticky top-0 z-50 border-b border-neutral-content/15 bg-neutral text-neutral-content">
			{/* Without JS the Menu button cannot open the nav, so show the nav instead. That makes
			    the header 113-157px tall, so it stops being sticky and the 65px scroll padding
			    (sized for the sticky header) is dropped: nothing can then sit under it. */}
			<noscript>
				<style>{`@media (max-width:1049.98px){#${NAV_ID}{display:flex;order:9;flex-basis:100%}#${MENU_ID}{display:none}#${HEADER_ID}{position:static}html{scroll-padding-top:0}}`}</style>
			</noscript>
			<div className="mx-auto flex min-h-16 max-w-[1360px] flex-wrap items-center gap-x-1.5 px-[max(1rem,6vw)] py-2.5 min-[1050px]:py-0 min-[480px]:gap-x-3 min-[1050px]:flex-nowrap min-[1050px]:gap-x-8">
				<Link
					href={localizedPath("/", locale)}
					aria-label="Recursive Solutions home"
					className="flex min-h-11 shrink-0 items-center rounded-sm focus-ring-dark"
				>
					<Image
						src="/logo-horizontal-no-bg-with-text-light.png"
						alt=""
						width={Math.round(28 * LOGO_RATIO)}
						height={28}
						priority
						className="h-4 w-auto min-[320px]:h-5 min-[480px]:h-7"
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
							className="inline-flex min-h-11 items-center rounded-sm text-[15px] font-bold underline-offset-[7px] hover:underline aria-[current=page]:underline focus-ring-dark"
						>
							{l.label}
						</Link>
					))}
				</nav>
				<Link
					href={localizedPath("/contact", locale)}
					className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[5px] bg-accent px-2.5 text-sm font-bold text-accent-content hover:underline min-[480px]:gap-2 min-[480px]:px-5 min-[480px]:text-[15px] min-[1050px]:ml-0 focus-ring-dark"
				>
					Let&rsquo;s talk
					<span aria-hidden="true" className="hidden min-[360px]:inline">&rarr;</span>
				</Link>
				<button
					type="button"
					id={MENU_ID}
					ref={menuButton}
					aria-expanded={open}
					aria-controls={NAV_ID}
					onClick={() => setOpen((o) => !o)}
					className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[5px] border border-neutral-content/40 px-2.5 text-sm min-[480px]:px-3 font-bold hover:border-neutral-content min-[1050px]:hidden focus-ring-dark"
				>
					Menu
				</button>
			</div>
		</header>
	)
}
