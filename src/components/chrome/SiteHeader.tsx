"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import { CtaButton, SHELL } from "@/components/site/blocks"
import { localizedPath } from "@/lib/i18n-utils"
import { NAV_ITEMS, currentNavKey, sitePath, type NavLink } from "./chrome-links"

const NAV_ID = "site-nav"
const MENU_ID = "site-menu-button"
const HEADER_ID = "site-header"
/** The value of `open` while the small-screen Menu panel shows; otherwise it is a drop-down's key. */
const PANEL = "panel"

const FOCUS = "rounded-sm focus-ring-dark"
/** Text of a top-level item, underlined when it is the current section. */
const ITEM = "min-h-11 items-center text-[15px] font-bold underline-offset-[7px] aria-[current]:underline"
/** An open menu never grows past the screen; it scrolls inside. */
const FIT = "max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain"

/**
 * Without JS no button can open a menu, so the whole nav shows, at every width,
 * as a block under the bar. That is taller than the 65px scroll padding, so the
 * header stops being sticky and the padding is dropped: nothing can sit under it.
 */
const NO_JS_CSS = `
#${HEADER_ID}{position:static}
#${HEADER_ID} div{flex-wrap:wrap;justify-content:space-between;padding-top:.625rem}
#${NAV_ID}{display:block;position:static;order:9;flex-basis:100%;grid-column:1/-1;max-height:none;margin:0;padding:0 0 1.25rem;border:0}
#${NAV_ID} ul ul{display:block;position:static;max-height:none;border:0}
#${NAV_ID} button,#${MENU_ID}{display:none}
#${NAV_ID} p{display:flex}
html{scroll-padding-top:0}`

/**
 * Marks a button that opens a drop-down. The one approved exception to the no-arrows rule
 * (Kyle, 2026-12-23): Services and Industries only, never a link or another button.
 */
function MenuChevron() {
	return (
		<svg aria-hidden="true" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.75" className="ml-1.5 h-1.5 w-2.5 shrink-0">
			<path d="m1 1 4 4 4-4" />
		</svg>
	)
}

function SubLinks({ links, path, locale }: { links: readonly NavLink[]; path: string; locale: string }) {
	return links.map((l) => (
		<li key={l.href}>
			<Link
				href={localizedPath(l.href, locale)}
				aria-current={path === l.href ? "page" : undefined}
				className={`flex min-h-11 items-center text-[15px] underline-offset-[5px] hover:text-secondary aria-[current]:underline ${FOCUS}`}
			>
				{l.label}
			</Link>
			{l.links && (
				<ul aria-label={l.label} className="pl-5">
					<SubLinks links={l.links} path={path} locale={locale} />
				</ul>
			)}
		</li>
	))
}

/**
 * 2027 site header. Sticky, 65px tall (64px plus its border). From 1050px the nav
 * is in the bar and Services and Industries open as drop-downs; below that the
 * same nav is a panel behind the Menu button. Both hang below the bar without
 * changing its height, and one is open at a time.
 *
 * The bar is one row at every width: the buttons keep their size and the logo
 * takes what is left, up to 140px on phones and 190px from 640px. Below 390px the
 * side padding tightens so the logo keeps about 105px at 320px.
 */
export function SiteHeader({ locale }: { locale: string }) {
	const [open, setOpen] = useState<string | null>(null)
	const opener = useRef<HTMLButtonElement>(null)
	const nav = useRef<HTMLElement>(null)
	const header = useRef<HTMLElement>(null)
	const pathname = usePathname() ?? "/"
	const path = sitePath(pathname, locale)
	const current = currentNavKey(pathname, locale)

	const toggle = (key: string) => (e: MouseEvent<HTMLButtonElement>) => {
		opener.current = e.currentTarget
		setOpen((was) => (was === key ? null : key))
	}

	// Back and forward buttons; link clicks close the menu themselves.
	useEffect(() => setOpen(null), [pathname])

	useEffect(() => {
		if (!open) return
		// The panel comes before the Menu button in the page, so Tab alone would skip it.
		if (open === PANEL) nav.current?.querySelector<HTMLAnchorElement>("a")?.focus()
		// A drop-down's button and list share an <li>; the panel belongs to the whole header.
		const inside = opener.current?.closest("li") ?? header.current
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return
			setOpen(null)
			opener.current?.focus()
		}
		// Focus leaving counts too: an open menu would cover what Tab reaches next.
		const onLeave = (e: Event) => {
			if (!inside?.contains(e.target as Node)) setOpen(null)
		}
		document.addEventListener("keydown", onKey)
		document.addEventListener("pointerdown", onLeave)
		document.addEventListener("focusin", onLeave)
		return () => {
			document.removeEventListener("keydown", onKey)
			document.removeEventListener("pointerdown", onLeave)
			document.removeEventListener("focusin", onLeave)
		}
	}, [open])

	// The header is sticky, so keyboard focus scrolled to the top edge (Shift+Tab)
	// would land underneath it (WCAG 2.4.11). The root layout sets a static 65px
	// scroll padding; this keeps it equal to the real height when larger text makes
	// the bar taller. Clearing the inline value on unmount falls back to the baseline.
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
		<header
			id={HEADER_ID}
			ref={header}
			onClick={(e) => {
				if ((e.target as HTMLElement).closest("a")) setOpen(null)
			}}
			className="sticky top-0 z-50 border-b border-neutral-content/15 bg-neutral text-neutral-content"
		>
			<noscript>
				<style>{NO_JS_CSS}</style>
			</noscript>
			<div
				className={`${SHELL} grid min-h-16 max-[389.98px]:px-3 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-1.5 min-[480px]:gap-x-3 min-[1050px]:flex min-[1050px]:gap-x-8`}
			>
				<Link
					href={localizedPath("/", locale)}
					aria-label="Recursive Solutions home"
					onClick={(e) => {
						// Already home: a link to the same page would leave the scroll where it is.
						const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
						if (path === "/" && !newTab) window.scrollTo(0, 0)
					}}
					className={`flex min-h-11 w-full max-w-[140px] shrink-0 items-center min-[640px]:max-w-[190px] ${FOCUS}`}
				>
					<Image
						src="/logo-horizontal-no-bg-with-text-light.png"
						alt=""
						width={190}
						height={36}
						priority
						className="h-auto w-full"
					/>
				</Link>
				<nav
					id={NAV_ID}
					ref={nav}
					aria-label="Main"
					className={`${open === PANEL ? "block" : "hidden"} ${FIT} absolute inset-x-0 top-full border-b border-neutral-content/15 bg-neutral px-[max(1rem,6vw)] pb-5 min-[1050px]:static min-[1050px]:ml-auto min-[1050px]:block min-[1050px]:max-h-none min-[1050px]:overflow-visible min-[1050px]:border-0 min-[1050px]:p-0`}
				>
					<ul className="min-[1050px]:flex min-[1050px]:gap-x-[2vw]">
						{NAV_ITEMS.map((item) => {
							const isCurrent = current === item.key
							if ("href" in item) {
								return (
									<li key={item.key}>
										<Link
											href={localizedPath(item.href, locale)}
											aria-current={path === item.href ? "page" : isCurrent ? "true" : undefined}
											className={`flex ${ITEM} hover:text-secondary ${FOCUS}`}
										>
											{item.label}
										</Link>
									</li>
								)
							}
							const listId = `site-nav-${item.key}`
							return (
								<li key={item.key} className="relative">
									<button
										type="button"
										aria-expanded={open === item.key}
										aria-controls={listId}
										aria-current={isCurrent ? "true" : undefined}
										onClick={toggle(item.key)}
										className={`hidden cursor-pointer ${ITEM} hover:text-secondary aria-expanded:text-secondary min-[1050px]:flex ${FOCUS}`}
									>
										{item.label}
										<MenuChevron />
									</button>
									{/* In the Menu panel the group is always open, so its name is plain text. */}
									<p aria-current={isCurrent ? "true" : undefined} className={`flex ${ITEM} min-[1050px]:hidden`}>
										{item.label}
									</p>
									<ul
										id={listId}
										aria-label={item.label}
										className={`${open === item.key ? "" : "min-[1050px]:hidden"} pl-5 min-[1050px]:absolute min-[1050px]:-left-5 min-[1050px]:top-[calc(100%+10px)] min-[1050px]:max-h-[calc(100dvh-65px)] min-[1050px]:w-max min-[1050px]:min-w-44 min-[1050px]:overflow-y-auto min-[1050px]:rounded-b-[5px] min-[1050px]:border min-[1050px]:border-neutral-content/15 min-[1050px]:bg-neutral min-[1050px]:px-5 min-[1050px]:py-2`}
									>
										<SubLinks links={item.links} path={path} locale={locale} />
									</ul>
								</li>
							)
						})}
					</ul>
				</nav>
				<CtaButton
					locale={locale}
					surface="dark"
					className="shrink-0 whitespace-nowrap max-[479.98px]:px-2 max-[389.98px]:px-1.5 max-[479.98px]:text-[13px]"
				/>
				<button
					type="button"
					id={MENU_ID}
					aria-expanded={open === PANEL}
					aria-controls={NAV_ID}
					onClick={toggle(PANEL)}
					className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-neutral-content/40 px-3 text-sm font-bold hover:border-secondary hover:text-secondary max-[479.98px]:px-2 max-[389.98px]:px-1.5 max-[479.98px]:text-[13px] min-[1050px]:hidden focus-ring-dark"
				>
					Menu
				</button>
			</div>
		</header>
	)
}
