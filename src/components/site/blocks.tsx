import Link from "next/link"
import { localizedPath } from "@/lib/i18n-utils"

// The 2027 design's shared building blocks: layout shell, section spacing,
// buttons, text links, headings, cards and form fields. Every 2027 page and form uses these
// instead of its own class strings. No motion: hover and focus states only.

/** Background a control sits on; it picks the hover color and focus ring that show there. */
export type Surface = "light" | "dark"

export const SHELL = "mx-auto w-full max-w-[1360px] px-[max(1rem,6vw)]"
export const SECTION = `${SHELL} py-[clamp(3.5rem,7vw,7.75rem)]`
/** Two columns from 850px. */
export const SPLIT = "grid gap-8 min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]"

// Type styles only: each use sets its own margins and measure.
export const H1 = "text-[clamp(2.25rem,5.3vw,5.625rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance"
export const H2 = "text-[clamp(2.25rem,4.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance"
export const H3 = "text-[clamp(1.75rem,2.7vw,2.875rem)] font-semibold leading-tight tracking-[-0.04em]"
export const H3_SMALL = "text-[clamp(1.5rem,2.2vw,1.95rem)] font-semibold leading-tight tracking-[-0.03em]"
/** A large result figure. */
export const FIGURE = "text-[clamp(2.625rem,4.5vw,5.125rem)] font-semibold leading-none tracking-[-0.05em] text-primary"
/** The serif italic half of a heading. */
export const EM = "font-display font-normal italic"
/** The line under a heading. */
export const LEAD = "max-w-[52ch] text-lg"

export const CARD_GRID = "grid gap-8 min-[850px]:grid-cols-3 min-[850px]:gap-[22px]"
/** Two cards to a row from 850px. */
export const CARD_GRID_2 = "grid gap-x-[22px] gap-y-12 min-[850px]:grid-cols-2"
export const CARD = "flex min-w-0 flex-col border-t border-base-300 pt-4"

const BUTTON_BASE = "inline-flex min-h-11 max-w-full items-center rounded-[5px] bg-accent px-5 font-bold text-accent-content"
export const BUTTON: Record<Surface, string> = {
	light: `${BUTTON_BASE} hover:bg-primary hover:text-primary-content focus-ring-light`,
	dark: `${BUTTON_BASE} hover:bg-neutral-content hover:text-neutral focus-ring-dark`,
}

const TEXT_LINK_BASE = "inline-flex min-h-11 items-center border-b border-current font-bold"
export const TEXT_LINK: Record<Surface, string> = {
	light: `${TEXT_LINK_BASE} hover:border-accent hover:text-primary focus-ring-light`,
	dark: `${TEXT_LINK_BASE} hover:text-secondary focus-ring-dark`,
}

/** A link inside running text. */
export const INLINE_LINK: Record<Surface, string> = {
	light: "rounded-[2px] font-bold text-primary underline underline-offset-4 hover:text-base-content focus-ring-light",
	dark: "rounded-[2px] font-bold underline underline-offset-4 hover:text-secondary focus-ring-dark",
}

/** A text field, select or text area under its visible label. */
export const CONTROL =
	"mt-2 block min-h-11 w-full rounded-[3px] border border-base-content/60 bg-white px-3 py-3 text-base font-normal text-base-content placeholder:text-base-content/70 aria-invalid:border-2 aria-invalid:border-error focus-ring-light"

/** The site's one call to action. */
export const CTA = { label: "Talk to our team", href: "/contact" } as const

/** `className` is for placement and responsive sizing, not a different look. */
export function CtaButton({ locale, surface, className = "" }: { locale: string; surface: Surface; className?: string }) {
	return (
		<Link href={localizedPath(CTA.href, locale)} className={`${BUTTON[surface]} ${className}`}>
			{CTA.label}
		</Link>
	)
}

/** The reading surface every page sits on. */
export function PageFrame({ children }: { children: React.ReactNode }) {
	return (
		<div className="bg-base-100 text-base-content">
			{children}
		</div>
	)
}
