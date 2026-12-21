"use client"

import { useEffect } from "react"
import { localizedPath } from "@/lib/i18n-utils"
import { legacyHashTarget } from "@/lib/inquiry"

/**
 * Old campaign links point at `/#contact` (the Lucy V2 home's form). On first
 * load and on every hash change, send them to `/contact` with their query
 * string (UTM and other attribution) intact. `replace` keeps the dead `/#contact`
 * entry out of history so Back does not bounce the visitor forward again.
 */
export function LegacyHashRedirect({ locale }: { locale: string }) {
	useEffect(() => {
		const check = () => {
			const target = legacyHashTarget(window.location.href)
			if (target) window.location.replace(localizedPath(target, locale))
		}
		check()
		window.addEventListener("hashchange", check)
		return () => window.removeEventListener("hashchange", check)
	}, [locale])
	return null
}
