import { socialImageMetadata } from '@/lib/social-image'
import type { Metadata } from 'next'
import { DM_Sans, Source_Serif_4 } from 'next/font/google'

// Italic is for the emphasized words in 2027 headings ("Our team.").
const display = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
})

// 2027 design system: headings and body (see [data-theme='rs-2027'] in globals.css).
const sans2027 = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

// Font Awesome configuration - prevent FOUC
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false

import { GrowthEngineProvider } from '@growth-engine/sdk-client'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { SITE_URL } from '@/lib/sitemap-shared'
import './globals.css'

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: 'Recursive Solutions',
	description: 'Recursive Solutions, powered by Growth Engine',
	...socialImageMetadata(),
	icons: {
		icon: [
			{ url: '/favicon_io/favicon.ico', sizes: 'any' },
			{ url: '/favicon_io/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
			{ url: '/favicon_io/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
		],
		apple: '/favicon_io/apple-touch-icon.png',
	},
	manifest: '/favicon_io/site.webmanifest',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	// scroll-pt-[65px]: clears the sticky 2027 header (64px + 1px border) for anchors, the
	// skip link and keyboard focus, with or without JS. SiteHeader overrides it with the
	// measured height when the header wraps or the menu opens (WCAG 2.4.11).
	return (
		<html lang="en" data-theme="rs" className={`${display.variable} ${sans2027.variable} scroll-pt-[65px]`} suppressHydrationWarning>
			<head>
				{/* Without JS the IntersectionObserver never fires — force reveal
				    elements visible so content is never stuck hidden (SEO/no-JS). */}
				<noscript>
					<style>{`.reveal{opacity:1!important;transform:none!important}.reveal-clip{clip-path:none!important}`}</style>
				</noscript>
			</head>
			<body className="min-h-screen flex flex-col">
				<GoogleAnalytics />
				<GrowthEngineProvider>
					{children}
				</GrowthEngineProvider>
			</body>
		</html>
	)
}
