import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/rs/Icon'
import { PostCard } from '@/components/rs/PostCard'
import { S } from '@/components/rs/styles'
import { TeamRow } from '@/components/rs/Team'
import { ClosingSection } from '@/components/site/ClosingSection'
import { COMPANY_LINE } from '@/data/company'
import { localizedPath } from '@/lib/i18n-utils'
import { getLatestPosts } from '@/lib/latest-posts'
import { robotsFor } from '@/lib/page-metadata'
import { buildUrl } from '@/lib/sitemap-shared'
import { socialImageMetadata } from '@/lib/social-image'

type Props = { params: Promise<{ locale: string }> }

// The page shows the newest blog posts. Without this it would be frozen at build
// time until the next deploy; same window as the blog list.
export const revalidate = 60

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	const title = 'Recursive Solutions: Launch, Grow and Operate Your Small Business'
	const description = COMPANY_LINE
	const social = socialImageMetadata(title)
	return {
		...social,
		title,
		description,
		// Self-referencing: `/` for the default language, `/fr` for secondary ones.
		alternates: { canonical: buildUrl('', locale) },
		openGraph: { title, description, url: buildUrl('', locale), type: 'website', ...social.openGraph },
		robots: robotsFor(''),
	}
}

export default async function HomePage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	const posts = await getLatestPosts(locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top" style={{ minHeight: '700px' }}>
					<div className="rs-top-photo">
						<div className="rs-top-crop">
							<img
								className="rs-crop-team"
								src="/2027/photos/home-team.jpg"
								alt="Four colleagues, two women and two men, talk over a laptop at a table."
								style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '0% 40%', display: 'block' }}
								fetchPriority="high"
							/>
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text">
							<h1 style={{ margin: '0', fontSize: 'clamp(46px, 5.2vw, 72px)', lineHeight: 1.02, letterSpacing: '-0.05em', fontWeight: 600, color: '#F9F8F4' }}>
								Your business.
								<br />
								<em style={S.serifTeal}>Our team.</em>
							</h1>
							<p style={{ margin: '0', maxWidth: '460px', fontSize: '24px', lineHeight: 1.4, fontWeight: 600, color: '#F9F8F4' }}>
								Behind-the-scenes work is time‑consuming and costly.
								<br />
								Outsource it.
							</p>
							<div style={{ paddingTop: '10px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(58.5%, calc(100% - 318px))', top: '6%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
									<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>New inquiry</strong>
								<span style={S.noteText}>Reply sent</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(73%, calc(100% - 318px))', top: '71%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M13 21h8" />
									<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Agreement signed</strong>
								<span style={S.noteText}>Invoice goes out next</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(57%, calc(100% - 318px))', top: '82%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
									<path d="M14 2v5a1 1 0 0 0 1 1h5" />
									<path d="M10 9H8" />
									<path d="M16 13H8" />
									<path d="M16 17H8" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Tuesday’s blog post</strong>
								<span style={S.noteText}>Ready for your OK</span>
							</span>
							<span style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2.5px solid #8FA0AF', boxSizing: 'border-box' }} />
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(58.5%, calc(100% - 318px))', top: '6%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M12 17V7" />
									<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
									<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Invoice paid</strong>
								<span style={S.noteText}>Receipt sent</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
					</div>
					<button type="button" className="rs-pause" aria-label="Pause the movement">
						<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="#FFFFFF">
							<rect x="2.5" y="1.5" width="4" height="13" rx="1" />
							<rect x="9.5" y="1.5" width="4" height="13" rx="1" />
						</svg>
						<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="#FFFFFF">
							<path d="M4 1.8 V14.2 L14 8 Z" />
						</svg>
					</button>
				</div>
			</section>
			{/* Services */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '10px 40px' }}>
							<h2 style={S.h2}>
								What do you need <span style={{ fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400 }}>right now?</span>
							</h2>
							<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.45, color: '#46566A' }}>Start with one. Add more when you’re ready.</p>
						</div>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '32px' }}>
							<div style={S.stack14}>
								<img
									src="/2027/photos/launch-florist.jpg"
									alt="A florist arranges flowers in her shop."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '38% 40%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Launch</h3>
								<p style={S.text17Loose}>We help you define your services, build the website and choose the software, so there’s a clear path to your first client.</p>
								<div style={S.cardFoot}>
									<Link href={to('/services/launch')} style={S.textLink}>
										Explore Launch
									</Link>
								</div>
							</div>
							<div style={S.stack14}>
								<img
									src="/2027/photos/grow-cafe-notes.jpg"
									alt="Two people compare notes at a café."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '42% 50%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Grow</h3>
								<p style={S.text17Loose}>We take on the blog, social content, keyword research and analytics, so people find you and you see what’s working.</p>
								<div style={S.cardFoot}>
									<Link href={to('/services/grow')} style={S.textLink}>
										Explore Grow
									</Link>
								</div>
							</div>
							<div style={S.stack14}>
								<img
									src="/2027/photos/operate-laptop-documents.jpg"
									alt="Colleagues review documents alongside a laptop."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '50% 50%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Operate</h3>
								<p style={S.text17Loose}>We set up onboarding, scheduling, billing and reports, so everyone works from the same information.</p>
								<div style={S.cardFoot}>
									<Link href={to('/services/operate')} style={S.textLink}>
										Explore Operate
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Results */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>What changed for our clients</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.resultCard}>
								<div style={S.resultTop}>
									<p style={{ margin: '0', fontSize: '18px', fontWeight: 700, color: '#65DADD' }}>Launch</p>
									<div style={{ height: '132px', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '7px', alignItems: 'end' }}>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.3)' }}>
												<Icon size={19} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span style={S.rowLabel}>Mon</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.3)' }}>
												<Icon size={19} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span style={S.rowLabel}>Tue</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.3)' }}>
												<Icon size={19} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span style={S.rowLabel}>Wed</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.3)' }}>
												<Icon size={19} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span style={S.rowLabel}>Thu</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.3)' }}>
												<Icon size={19} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span style={S.rowLabel}>Fri</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: 'rgba(255,255,255,.13)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
											<span style={S.rowLabel}>Sat</span>
										</div>
										<div style={S.barLabel}>
											<span className="rs-day" style={{ height: '58px', borderRadius: '5px', background: 'rgba(255,255,255,.13)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
											<span style={S.rowLabel}>Sun</span>
										</div>
									</div>
									<p className="rs-number" style={S.bigNumber}>
										1 week
									</p>
								</div>
								<div style={S.resultBody}>
									<p style={S.resultTitle}>to build a new website</p>
									<p style={S.text17Loose}>A consulting firm that had just opened. Every page, written and designed.</p>
									<div style={S.cardFoot}>
										<Link href={to('/use-cases/valxcore')} style={S.textLink}>
											See the Valxcore project
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.resultCard}>
								<div style={S.resultTop}>
									<p style={{ margin: '0', fontSize: '18px', fontWeight: 700, color: '#65DADD' }}>Grow</p>
									<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
										<div style={S.barColumn}>
											<span style={{ fontWeight: 700, fontSize: '18px' }}>279</span>
											<div style={{ height: '26px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
											<span style={S.rowLabel}>Before</span>
										</div>
										<div style={S.barColumn}>
											<span style={{ fontWeight: 700, fontSize: '18px' }}>801</span>
											<div style={{ height: '76px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
											<span style={S.rowLabel}>After</span>
										</div>
									</div>
									<p className="rs-number" style={S.bigNumber}>
										2.9×
									</p>
								</div>
								<div style={S.resultBody}>
									<p style={S.resultTitle}>visits from search</p>
									<p style={S.text17Loose}>An education platform, in the 90 days after moving its blog to&nbsp;us.</p>
									<div style={S.cardFoot}>
										<Link href={to('/use-cases/livecase')} style={S.textLink}>
											See the LiveCase project
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.resultCard}>
								<div style={S.resultTop}>
									<p style={{ margin: '0', fontSize: '18px', fontWeight: 700, color: '#65DADD' }}>Operate</p>
									<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
										<div style={S.barColumn}>
											<span style={{ fontWeight: 700, fontSize: '18px' }}>100%</span>
											<div style={{ height: '76px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
											<span style={S.rowLabel}>Before</span>
										</div>
										<div style={S.barColumn}>
											<span style={{ fontWeight: 700, fontSize: '18px' }}>15%</span>
											<div style={{ height: '11px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
											<span style={S.rowLabel}>After</span>
										</div>
									</div>
									<p className="rs-number" style={S.bigNumber}>
										85%
									</p>
								</div>
								<div style={S.resultBody}>
									<p style={S.resultTitle}>less in unpaid invoices</p>
									<p style={S.text17Loose}>A tax strategy firm. More than 650 routine steps a month now run on their own, too.</p>
									<div style={S.cardFoot}>
										<Link href={to('/use-cases/roadmap-tax')} style={S.textLink}>
											See the Roadmap project
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* A day */}
			<section data-tabs="" style={S.sectionTint}>
				<div style={S.wrap}>
					<div className="rs-questions" style={{ alignItems: 'center' }}>
						<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
							<h2 style={S.h2}>Is your business ready for what’s next?</h2>
							<p style={{ margin: '0', fontSize: '19px', lineHeight: 1.5, color: '#33475B' }}>Here’s what a day looks like when the routine work is handled and your team can focus on clients.</p>
							<div style={S.stack12}>
								<button
									type="button"
									data-tab="professional"
									aria-pressed="true"
									className="rs-lift rs-tab"
									style={{
										width: '100%',
										textAlign: 'left',
										border: '0',
										borderRadius: '8px',
										padding: '24px 26px',
										font: 'inherit',
										fontSize: '22px',
										fontWeight: 600,
										letterSpacing: '-0.02em',
										cursor: 'pointer',
										display: 'flex',
										alignItems: 'center',
										gap: '16px',
									}}
								>
									<Icon size={28}>
										<path d="m11 17 2 2a1 1 0 1 0 3-3" />
										<path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
										<path d="m21 3 1 11h-2" />
										<path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
										<path d="M3 4h8" />
									</Icon>
									Professional services
								</button>
								<button
									type="button"
									data-tab="contractors"
									aria-pressed="false"
									className="rs-lift rs-tab"
									style={{
										width: '100%',
										textAlign: 'left',
										border: '0',
										borderRadius: '8px',
										padding: '24px 26px',
										font: 'inherit',
										fontSize: '22px',
										fontWeight: 600,
										letterSpacing: '-0.02em',
										cursor: 'pointer',
										display: 'flex',
										alignItems: 'center',
										gap: '16px',
									}}
								>
									<Icon size={28}>
										<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
										<path d="m18 15 4-4" />
										<path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
									</Icon>
									Contractors and trades
								</button>
								<button
									type="button"
									data-tab="startups"
									aria-pressed="false"
									className="rs-lift rs-tab"
									style={{
										width: '100%',
										textAlign: 'left',
										border: '0',
										borderRadius: '8px',
										padding: '24px 26px',
										font: 'inherit',
										fontSize: '22px',
										fontWeight: 600,
										letterSpacing: '-0.02em',
										cursor: 'pointer',
										display: 'flex',
										alignItems: 'center',
										gap: '16px',
									}}
								>
									<Icon size={28}>
										<path d="M10 21H2" />
										<path d="M10 3H7a2 2 0 0 0-2 2v16" />
										<path d="M14 12h.01" />
										<path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
										<path d="M22 21h-3" />
									</Icon>
									Entrepreneurs and startups
								</button>
							</div>
						</div>
						<div style={{ background: 'radial-gradient(95% 120% at 100% -18%, #1F4E77 0%, #0F2A44 44%, #081624 84%)', color: '#F9F8F4', borderRadius: '8px', padding: '44px 42px', boxShadow: '0 26px 60px rgba(8,22,36,.28)' }}>
							<div data-panel="professional" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '26px' }}>
								<div style={{ position: 'absolute', left: '27px', top: '20px', bottom: '40px', width: '4px', background: 'linear-gradient(#2B4D73, #65DADD)' }} />
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
											<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>8 AM</p>
										<p style={S.timelineTitle}>Receive a referral</p>
										<p style={S.timelineText}>Acknowledge the introduction and log the service requested.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
											<path d="M16 3.128a4 4 0 0 1 0 7.744" />
											<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
											<circle cx="9" cy="7" r="4" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>11 AM</p>
										<p style={S.timelineTitle}>Route the inquiry</p>
										<p style={S.timelineText}>Send it to the right consultant or their backup.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M13 5h8" />
											<path d="M13 12h8" />
											<path d="M13 19h8" />
											<path d="m3 17 2 2 4-4" />
											<path d="m3 7 2 2 4-4" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>2 PM</p>
										<p style={S.timelineTitle}>Prepare the meeting</p>
										<p style={S.timelineText}>AI groups the prospect’s questions into a draft agenda for the consultant.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
											<circle cx="12" cy="12" r="3" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>5 PM</p>
										<p style={S.timelineTitle}>Review open conversations</p>
										<p style={S.timelineText}>Flag introductions still waiting for a personal reply.</p>
									</div>
								</div>
							</div>
							<div data-panel="contractors" hidden style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '26px' }}>
								<div style={{ position: 'absolute', left: '27px', top: '20px', bottom: '40px', width: '4px', background: 'linear-gradient(#2B4D73, #65DADD)' }} />
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
											<path d="m18 15 4-4" />
											<path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>8 AM</p>
										<p style={S.timelineTitle}>Capture a quote request</p>
										<p style={S.timelineText}>Record the job type and service area while you’re on site.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M13 21h8" />
											<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>11 AM</p>
										<p style={S.timelineTitle}>Prepare the follow-up</p>
										<p style={S.timelineText}>AI drafts a reminder for the estimator to review against the agreed date.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M15 6a9 9 0 0 0-9 9V3" />
											<circle cx="18" cy="6" r="3" />
											<circle cx="6" cy="18" r="3" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>2 PM</p>
										<p style={S.timelineTitle}>Catch the exceptions</p>
										<p style={S.timelineText}>Route a scope change to the estimator and pause reminders.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M13 5h8" />
											<path d="M13 12h8" />
											<path d="M13 19h8" />
											<path d="m3 17 2 2 4-4" />
											<path d="m3 7 2 2 4-4" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>5 PM</p>
										<p style={S.timelineTitle}>Close the day</p>
										<p style={S.timelineText}>Send a list of quotes waiting on a decision.</p>
									</div>
								</div>
							</div>
							<div data-panel="startups" hidden style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '26px' }}>
								<div style={{ position: 'absolute', left: '27px', top: '20px', bottom: '40px', width: '4px', background: 'linear-gradient(#2B4D73, #65DADD)' }} />
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M8 2v3" />
											<path d="M16 2v3" />
											<rect x="3" y="3" width="18" height="18" rx="2" />
											<path d="M3 9h18" />
											<path d="M8 13h.01" />
											<path d="M12 13h.01" />
											<path d="M16 13h.01" />
											<path d="M8 17h.01" />
											<path d="M12 17h.01" />
											<path d="M16 17h.01" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>8 AM</p>
										<p style={S.timelineTitle}>Confirm a booking</p>
										<p style={S.timelineText}>Send a new client the time, the place and what to bring.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
											<path d="M14 2v5a1 1 0 0 0 1 1h5" />
											<path d="M10 9H8" />
											<path d="M16 13H8" />
											<path d="M16 17H8" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>11 AM</p>
										<p style={S.timelineTitle}>Send the agreement</p>
										<p style={S.timelineText}>AI fills in the name and services. You check it before it goes out.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M12 17V7" />
											<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
											<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>2 PM</p>
										<p style={S.timelineTitle}>Collect the first payment</p>
										<p style={S.timelineText}>Send the invoice as soon as the agreement is signed.</p>
									</div>
								</div>
								<div style={S.timelineStep}>
									<span style={S.timelineNumber}>
										<Icon size={22} width={2.3} color="#081624">
											<path d="M13 5h8" />
											<path d="M13 12h8" />
											<path d="M13 19h8" />
											<path d="m3 17 2 2 4-4" />
											<path d="m3 7 2 2 4-4" />
										</Icon>
									</span>
									<div>
										<p style={S.timelineLabel}>5 PM</p>
										<p style={S.timelineTitle}>See what’s next</p>
										<p style={S.timelineText}>Get a short list of every client and their next step.</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* How we work */}
			<section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(#D5F2F2 14px, #081624 14px)', color: '#F9F8F4' }}>
				<div aria-hidden="true" style={S.blueGlow} />
				<svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" style={S.waveShade}>
					<path d="M0 -6 H1440 V22 C 1080 100 420 -30 0 58 Z" fill="#D5F2F2" />
				</svg>
				<div aria-hidden="true" className="rs-lights" style={S.wave}>
					<img src="/2027/ribbons/wave-top.webp" alt="" style={S.waveImage} loading="lazy" decoding="async" />
					<img src="/2027/ribbons/wave-top-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} loading="lazy" decoding="async" />
				</div>
				<div style={S.wrapUnderWave}>
					<div style={S.stack40}>
						<div style={{ maxWidth: '1136px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
							<h2 style={{ margin: '0', textWrap: 'balance', fontSize: 'clamp(42px, 5.6vw, 76px)', lineHeight: 1.02, letterSpacing: '-0.05em', fontWeight: 600, color: '#F9F8F4' }}>
								Two ways to <em style={S.serifTeal}>work with us.</em>
							</h2>
							<p style={{ margin: '0', fontSize: '22px', lineHeight: 1.45, color: '#DDE3E8', maxWidth: '700px' }}>Hand us one job, or have us stay on. Either way, we agree on the work and the price before we start.</p>
						</div>
						<div className="rs-ways">
							<div
								className="rs-way"
								style={{
									borderRadius: '8px',
									background: 'linear-gradient(180deg, #1B4A75 0%, #123253 34%, #0E2439 100%)',
									boxShadow: 'inset 0 1px 0 rgba(255,255,255,.18), 0 16px 34px rgba(0,0,0,.22)',
									padding: '34px 40px 38px',
									display: 'flex',
									flexDirection: 'column',
								}}
							>
								<div className="rs-lights" style={{ position: 'relative', height: '232px' }}>
									<div aria-hidden="true" style={{ position: 'absolute', inset: '12% 4% -2%', background: 'radial-gradient(closest-side, rgba(62,140,235,.42), rgba(62,140,235,0))' }} />
									<img
										src="/2027/ribbons/path.webp"
										alt="A path runs from a start line, past two markers, to a finish flag."
										style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1)' }}
										loading="lazy"
										decoding="async"
									/>
									<img
										src="/2027/ribbons/path-light.webp"
										alt=""
										className="rs-light rs-light-across"
										style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1)' }}
										loading="lazy"
										decoding="async"
									/>
								</div>
								<h3 style={{ margin: '24px 0 0', fontSize: '36px', lineHeight: 1.1, letterSpacing: '-0.035em', fontWeight: 600, color: '#FFFFFF' }}>By project</h3>
								<p style={{ margin: '10px 0 0', fontSize: '20px', lineHeight: 1.45, color: '#E4EBF1' }}>One job with a clear finish.</p>
								<div style={{ marginTop: '26px', borderTop: '1px solid rgba(255,255,255,.2)', paddingTop: '24px' }}>
									<p style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700, color: '#65DADD' }}>Good for</p>
									<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '19px', lineHeight: 1.35, color: '#FFFFFF' }}>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>A new website</span>
										</li>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>A software audit</span>
										</li>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>One process that keeps breaking</span>
										</li>
									</ul>
								</div>
								<p style={{ margin: 'auto 0 0', paddingTop: '28px', fontSize: '18px', lineHeight: 1.45, color: '#D3DDE6' }}>When it’s done, the work is yours.</p>
							</div>
							<div
								className="rs-way"
								style={{
									borderRadius: '8px',
									background: 'linear-gradient(180deg, #1B4A75 0%, #123253 34%, #0E2439 100%)',
									boxShadow: 'inset 0 1px 0 rgba(255,255,255,.18), 0 16px 34px rgba(0,0,0,.22)',
									padding: '34px 40px 38px',
									display: 'flex',
									flexDirection: 'column',
								}}
							>
								<div className="rs-lights" style={{ position: 'relative', height: '232px' }}>
									<div aria-hidden="true" style={{ position: 'absolute', inset: '12% 4% -2%', background: 'radial-gradient(closest-side, rgba(62,140,235,.42), rgba(62,140,235,0))' }} />
									<img src="/2027/ribbons/loop.webp" alt="A continuous loop." style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1.1)' }} loading="lazy" decoding="async" />
									<svg aria-hidden="true" viewBox="0 0 1600 864" className="rs-light" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', transform: 'scale(1.1)' }}>
										<defs>
											<filter id="rs-lt1b" filterUnits="userSpaceOnUse" x="-150" y="-150" width="1900" height="1164">
												<feGaussianBlur stdDeviation="24" />
											</filter>
											<clipPath id="rs-lt1c">
												<path
													d="M-200 -200 H1800 V1064 H-200 Z M977 219 950 234 923 249 897 265 871 282 846 299 821 317 797 334 773 352 749 369 726 387 703 404 680 419 657 435 634 449 612 463 590 476 568 488 547 499 623 655 650 641 676 626 703 611 728 594 753 577 778 561 803 544 827 527 851 511 875 494 899 477 922 461 945 446 968 430 991 416 1013 402 1035 390 1057 378 Z"
													clipRule="evenodd"
												/>
											</clipPath>
											<mask id="rs-lt1" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="864">
												<g>
													<g filter="url(#rs-lt1b)">
														<path
															d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.2"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '27', strokeDasharray: '27 300' } as CSSProperties}
														/>
														<path
															d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.3"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '19', strokeDasharray: '19 300' } as CSSProperties}
														/>
														<path
															d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.42"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '12', strokeDasharray: '12 300' } as CSSProperties}
														/>
														<path
															d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.75"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '6', strokeDasharray: '6 300' } as CSSProperties}
														/>
													</g>
												</g>
												<g clipPath="url(#rs-lt1c)">
													<g filter="url(#rs-lt1b)">
														<path
															d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.2"
															strokeWidth="270"
															pathLength="76.2"
															className="rs-light-path"
															style={{ '--o': '38.9', strokeDasharray: '27 300' } as CSSProperties}
														/>
														<path
															d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.3"
															strokeWidth="270"
															pathLength="76.2"
															className="rs-light-path"
															style={{ '--o': '30.9', strokeDasharray: '19 300' } as CSSProperties}
														/>
														<path
															d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.42"
															strokeWidth="270"
															pathLength="76.2"
															className="rs-light-path"
															style={{ '--o': '23.9', strokeDasharray: '12 300' } as CSSProperties}
														/>
														<path
															d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.75"
															strokeWidth="270"
															pathLength="76.2"
															className="rs-light-path"
															style={{ '--o': '17.9', strokeDasharray: '6 300' } as CSSProperties}
														/>
													</g>
												</g>
												<g>
													<g filter="url(#rs-lt1b)">
														<path
															d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.2"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '113.9', strokeDasharray: '27 300' } as CSSProperties}
														/>
														<path
															d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.3"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '105.9', strokeDasharray: '19 300' } as CSSProperties}
														/>
														<path
															d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.42"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '98.9', strokeDasharray: '12 300' } as CSSProperties}
														/>
														<path
															d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
															fill="none"
															stroke="#FFFFFF"
															strokeOpacity="0.75"
															strokeWidth="270"
															pathLength="13.1"
															className="rs-light-path"
															style={{ '--o': '92.9', strokeDasharray: '6 300' } as CSSProperties}
														/>
													</g>
												</g>
											</mask>
										</defs>
										<image href="/2027/ribbons/loop-light.webp" x="0" y="0" width="1600" height="864" mask="url(#rs-lt1)" />
									</svg>
								</div>
								<h3 style={{ margin: '24px 0 0', fontSize: '36px', lineHeight: 1.1, letterSpacing: '-0.035em', fontWeight: 600, color: '#FFFFFF' }}>Ongoing</h3>
								<p style={{ margin: '10px 0 0', fontSize: '20px', lineHeight: 1.45, color: '#E4EBF1' }}>We stay on and keep things moving.</p>
								<div style={{ marginTop: '26px', borderTop: '1px solid rgba(255,255,255,.2)', paddingTop: '24px' }}>
									<p style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700, color: '#65DADD' }}>Good for</p>
									<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '19px', lineHeight: 1.35, color: '#FFFFFF' }}>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>Blog posts and social content</span>
										</li>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>Website updates</span>
										</li>
										<li style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
											<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
												<Icon size={16} width={3.2} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
											<span>Systems that need looking after</span>
										</li>
									</ul>
								</div>
								<p style={{ margin: 'auto 0 0', paddingTop: '28px', fontSize: '18px', lineHeight: 1.45, color: '#D3DDE6' }}>You see what we did and what’s next.</p>
							</div>
						</div>
						<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '22px 40px' }}>
							<p style={{ margin: '0', fontSize: '23px', lineHeight: 1.4, color: '#FFFFFF', maxWidth: '720px' }}>
								<strong style={{ fontWeight: 600, color: '#65DADD' }}>Not sure which one fits?</strong> Bring us one real problem. We’ll tell you what we’d do first.
							</p>
							<Link
								href={to('/contact')}
								className="rs-lift"
								style={{ display: 'inline-block', border: '2px solid #65DADD', color: '#65DADD', fontWeight: 700, fontSize: '18px', padding: '14px 26px', borderRadius: '6px', textDecoration: 'none' }}
							>
								Talk to our team
							</Link>
						</div>
					</div>
				</div>
			</section>
			{/* Team */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<h2 style={S.h2}>
								More capacity.
								<br />
								<span style={{ fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400 }}>Less overhead.</span>
							</h2>
							<p style={S.text18}>You get a team without another person to manage. You choose what to hand off, and you can see the progress.</p>
							<Link href={to('/about')} style={S.textLink}>
								Meet the team
							</Link>
						</div>
						<div>
							<TeamRow />
						</div>
					</div>
				</div>
			</section>
			{/* Blog */}
			{posts.length > 0 ? (
				<section style={S.sectionGray}>
					<div style={S.wrap}>
						<div style={S.stack40}>
							<div style={S.headingRow}>
								<h2 style={S.h2}>From the blog</h2>
								<Link href={to('/blog')} style={S.textLink}>
									See all posts
								</Link>
							</div>
							<div style={S.postGrid}>
								{posts.map((post) => (
									<PostCard key={post.slug} href={to(`/blog/${post.slug}`)} title={post.title} image={post.heroImageUrl} />
								))}
							</div>
						</div>
					</div>
				</section>
			) : null}
			<ClosingSection id="contact" locale={locale} />
		</div>
	)
}
