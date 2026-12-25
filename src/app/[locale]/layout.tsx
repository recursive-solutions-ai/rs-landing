import { notFound } from 'next/navigation'
import { getDictionary } from '@/i18n'
import { DictionaryProvider } from '@/i18n/client'
import { supportedLocales, isSupportedLocale } from '@/i18n/config'
import { SiteHeader } from '@/components/chrome/SiteHeader'
import { SiteFooter } from '@/components/chrome/SiteFooter'
import { ConsentBar } from '@/components/analytics/ConsentBar'
import { SiteBehavior } from '@/components/rs/SiteBehavior'
import { JsonLd } from '@/components/seo/JsonLd'
import { organizationLd, websiteLd } from '@/lib/seo-config'

export function generateStaticParams() {
	return supportedLocales.map((locale) => ({ locale }))
}

// Keep dynamicParams true (the default) so nested routes with their own
// generateStaticParams (e.g. blog/[slug]) can render on demand — a parent
// `dynamicParams = false` cascades to children and 404s any post added after
// the last build. Unknown locales are rejected in the body instead: without
// that guard, a stray root path with a dot (skipped by the proxy) would get
// treated as a "locale" and serve duplicate homepage HTML as a soft-200.
export const dynamicParams = true

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	// Bare paths are rewritten into [locale], so this segment matches ANY first
	// path segment. Reject anything that is not a real locale so `/bogus-xyz`
	// 404s instead of rendering a page with a garbage canonical.
	if (!isSupportedLocale(locale)) notFound()
	const dict = await getDictionary(locale)

	return (
		<DictionaryProvider dict={dict} locale={locale} supportedLocales={supportedLocales}>
			<JsonLd data={[organizationLd(), websiteLd()]} />
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[5px] focus:bg-base-100 focus:px-4 focus:text-sm focus:font-bold focus:text-base-content focus-ring-skip"
			>
				Skip to content
			</a>
			<ConsentBar locale={locale} />
			<SiteHeader locale={locale} />
			<main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
				{children}
			</main>
			<SiteFooter locale={locale} />
			<SiteBehavior />
		</DictionaryProvider>
	)
}
