import Link from 'next/link'
import { Fragment } from 'react'
import { CookieSettingsButton } from '@/components/analytics/ConsentBar'
import { COMPANY_LINE, LINKEDIN_URL, TEAM_EMAIL } from '@/data/company'
import { localizedPath } from '@/lib/i18n-utils'
import { FOOTER_COLUMNS, LEGAL_LINKS } from './chrome-links'

const LINK = { color: '#C6D0DA', textDecoration: 'none' }
/** The space before the dot does not break, so a line never starts with a dot. */
const DOT = <>&nbsp;· </>

/** 2027 site footer: logo and one line, three link columns, then the contact and legal line. */
export function SiteFooter({ locale }: { locale: string }) {
	return (
		<footer className="rs-site" style={{ background: '#081624', color: '#C6D0DA', fontSize: '16px', borderTop: '1px solid #23364A' }}>
			<div
				style={{ maxWidth: '1136px', margin: '0 auto', padding: '48px 24px 32px', display: 'flex', flexDirection: 'column', gap: '36px' }}
			>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '32px' }}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
						<img src="/2027/logo.png" alt="" loading="lazy" style={{ display: 'block', width: '186px', height: '36px' }} />
						<span>{COMPANY_LINE}</span>
					</div>
					{FOOTER_COLUMNS.map((column) => (
						<div key={column.heading} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
							<span style={{ fontWeight: 700, color: '#F9F8F4' }}>{column.heading}</span>
							{column.links.map((link) => (
								<Link key={link.href} href={localizedPath(link.href, locale)} style={LINK}>
									{link.label}
								</Link>
							))}
						</div>
					))}
				</div>
				<div style={{ borderTop: '1px solid #23364A', paddingTop: '20px', fontSize: '15px' }}>
					<a href={`mailto:${TEAM_EMAIL}`} className="rs-foot-link">
						{TEAM_EMAIL}
					</a>
					{DOT}
					<a href={LINKEDIN_URL} className="rs-foot-link">
						LinkedIn
					</a>
					{LEGAL_LINKS.map((link) => (
						<Fragment key={link.href}>
							{DOT}
							<Link href={localizedPath(link.href, locale)} className="rs-foot-link">
								{link.label}
							</Link>
						</Fragment>
					))}
					<CookieSettingsButton className="rs-foot-link" before={DOT} />
					{DOT}© Recursive Solutions
				</div>
			</div>
		</footer>
	)
}
