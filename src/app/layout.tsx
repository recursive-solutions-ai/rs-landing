import { socialImageMetadata } from '@/lib/social-image'
import type { Metadata } from 'next'
import { DM_Sans, Source_Serif_4 } from 'next/font/google'

// Serif for quotes, and in italic for the emphasized words in headings ("Our team.").
const display = Source_Serif_4({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
})

// Headings and body (see [data-theme='rs-2027'] in globals.css).
const sans2027 = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

import { ConsentedGrowthEngineProvider } from '@/components/analytics/ConsentedGrowthEngineProvider'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { COMPANY_LINE } from '@/data/company'
import { SITE_URL } from '@/lib/sitemap-shared'
import './globals.css'
import './rs-2027.css'

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: 'Recursive Solutions',
	description: COMPANY_LINE,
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
	// scroll-pt-[76px]: clears the sticky header (75px + 1px border) for anchors, the
	// skip link and keyboard focus, with or without JS. SiteHeader overrides it with the
	// measured height when larger text makes it taller (WCAG 2.4.11).
	return (
		<html lang="en" data-theme="rs-2027" className={`${display.variable} ${sans2027.variable} scroll-pt-[76px]`} suppressHydrationWarning>
			<body className="min-h-screen flex flex-col">
				<GoogleAnalytics />
				<ConsentedGrowthEngineProvider>
					{children}
				</ConsentedGrowthEngineProvider>
			</body>
		</html>
	)
}
