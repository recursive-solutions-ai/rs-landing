import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/roadmap-tax', locale, {
		title: 'Roadmap Tax: everyone on the same information',
		description: 'Roadmap Tax brought its client information into one place: 85% less in unpaid invoices, and new clients go from booked to signed and paid the same day.',
		type: 'article',
	})
}

export default async function RoadmapTaxPage({ params }: Props) {
	const { locale } = await params
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '680px' }}>
					<div className="rs-top-inner">
						<div className="rs-top-grid">
							<div style={S.topText}>
								<h1 style={{ margin: '0', fontSize: 'clamp(42px, 5.4vw, 68px)', lineHeight: 1.04, letterSpacing: '-0.045em', fontWeight: 600, color: '#F9F8F4', textWrap: 'balance' }}>
									Everyone working from <em style={S.serifTeal}>the same information.</em>
								</h1>
								<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '520px' }}>
									Roadmap’s client information was spread across several systems. We brought it into one place, automated the work behind it and gave the team time back.
								</p>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', borderTop: '1px solid #2C4157', paddingTop: '22px' }}>
									<div>
										<p style={S.caption}>Customer</p>
										<p style={S.rowValue}>Roadmap Tax Services</p>
									</div>
									<div>
										<p style={S.caption}>Location</p>
										<p style={S.rowValue}>San Diego, California</p>
									</div>
									<div>
										<p style={S.caption}>Business</p>
										<p style={S.rowValue}>Tax strategy firm for high earners and business owners</p>
									</div>
									<div>
										<p style={S.caption}>Scope</p>
										<p style={S.rowValue}>Client information&nbsp;· Automations&nbsp;· Billing&nbsp;· Reporting</p>
									</div>
								</div>
								<a href="https://www.roadmaptax.com" style={{ alignSelf: 'flex-start', color: '#65DADD', fontSize: '18px', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #65DADD', paddingBottom: '4px' }}>
									Visit roadmaptax.com
								</a>
							</div>
							<div style={S.topSide}>
								<div style={{ position: 'relative', padding: '0 0 70px 0' }}>
									<div style={S.panel}>
										<div style={S.browserBar}>
											<span style={S.browserDot} />
											<span style={S.browserDot} />
											<span style={S.browserDotTeal} />
										</div>
										<img src="/2027/clients/roadmap-tax.jpg" alt="The Roadmap Tax homepage." style={S.screenshot} />
									</div>
									<div style={{ position: 'absolute', right: '-18px', bottom: '0', width: '56%' }}>
										<div style={S.panel}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/roadmap-tax-services.jpg" alt="The services section of the Roadmap Tax website." style={S.screenshot} />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Three numbers */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.threeColumns}>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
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
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									85%
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>less in unpaid invoices</p>
								<p style={S.text17Loose}>In about three months, with automatic follow-ups and a team that reached out to clients.</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ height: '132px', display: 'grid', gridTemplateColumns: 'repeat(13, minmax(0, 1fr))', gap: '6px', alignContent: 'end' }}>
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
									<span style={S.square} />
								</div>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									650+
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>automated steps every month</p>
								<p style={S.text17Loose}>Running through Zapier, on top of the AI tools team members use themselves.</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ height: '132px', display: 'flex', alignItems: 'flex-end' }}>
									<div style={{ position: 'relative', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
										<span style={{ position: 'absolute', left: '16.666666666666668%', right: '16.666666666666668%', top: '23px', height: '4px', background: '#65DADD' }} />
										<div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
											<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.32)' }}>
												<Icon size={22} width={2.5} color="#081624">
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
											<span style={{ fontSize: '16px', fontWeight: 600 }}>Booked</span>
										</div>
										<div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
											<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.32)' }}>
												<Icon size={22} width={2.5} color="#081624">
													<path d="M13 21h8" />
													<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
												</Icon>
											</span>
											<span style={{ fontSize: '16px', fontWeight: 600 }}>Signed</span>
										</div>
										<div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
											<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#65DADD', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(101,218,221,.32)' }}>
												<Icon size={22} width={2.5} color="#081624">
													<path d="M12 17V7" />
													<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
													<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
												</Icon>
											</span>
											<span style={{ fontSize: '16px', fontWeight: 600 }}>Paid</span>
										</div>
									</div>
								</div>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									Same day
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>from booked to signed and paid</p>
								<p style={S.text17Loose}>For new clients.</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Why we started, and what the client says */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div className="rs-story">
						<p style={{ margin: '0', fontSize: 'clamp(30px, 3.7vw, 50px)', lineHeight: 1.13, letterSpacing: '-0.04em', fontWeight: 600, color: '#081624' }}>
							Jake runs operations at Roadmap Tax. The fixes that worked there are <em style={{ fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400, color: '#0A5C64' }}>why we started Recursive.</em>
						</p>
						<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '44px 44px 40px', boxShadow: '0 18px 44px rgba(8,22,36,.12)', position: 'relative', overflow: 'hidden' }}>
							<span aria-hidden="true" style={{ position: 'absolute', left: '0', top: '0', right: '0', height: '6px', background: 'linear-gradient(90deg, #2E6BD6, #65DADD 62%, #2FD3B0)' }} />
							<figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '28px' }}>
								<blockquote style={{ margin: '0', fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(28px, 4.4vw, 52px)', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
									<p style={{ margin: '0', paddingLeft: '0.5em', textIndent: '-0.5em' }}>
										<span style={{ color: '#0A5C64' }}>“</span>A fire and forget service.<span style={{ color: '#0A5C64' }}>”</span>
									</p>
								</blockquote>
								<figcaption style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '18px', lineHeight: 1.4 }}>
									<span aria-hidden="true" style={{ width: '48px', height: '4px', borderRadius: '2px', flex: 'none', background: 'linear-gradient(90deg, #2E6BD6, #12A3A8)' }} />
									<span>
										<strong>Jesse Lipscomb</strong>
										<br />
										CEO, Roadmap Tax Services
									</span>
								</figcaption>
							</figure>
						</div>
					</div>
				</div>
			</section>
			{/* The starting point */}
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
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<h2 style={S.h2Light}>Good work, spread across too many places.</h2>
							<p style={S.text20Light}>Roadmap had the clients and the expertise. But client details lived in several systems, so a simple question could mean looking in more than one place before anyone could answer it.</p>
						</div>
						<div>
							<svg
								className="rs-lights"
								role="img"
								aria-label="Client details from email, calendar, invoices, notes, agreements and spreadsheets come together in one place."
								viewBox="0 0 620 350"
								style={{ width: '100%', height: 'auto', display: 'block' }}
							>
								<path d="M70 50 Q 270.0 50 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M70 50 Q 270.0 50 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M70 50 Q 270.0 50 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M70 50 Q 270.0 50 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<path d="M210 24 Q 340.0 24 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M210 24 Q 340.0 24 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M210 24 Q 340.0 24 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M210 24 Q 340.0 24 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<path d="M350 58 Q 410.0 58 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M350 58 Q 410.0 58 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M350 58 Q 410.0 58 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M350 58 Q 410.0 58 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<path d="M60 170 Q 265.0 170 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M60 170 Q 265.0 170 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M60 170 Q 265.0 170 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M60 170 Q 265.0 170 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<path d="M62 286 Q 266.0 286 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M62 286 Q 266.0 286 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M62 286 Q 266.0 286 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M62 286 Q 266.0 286 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<path d="M212 310 Q 341.0 310 470 180" fill="none" stroke="#2B4D73" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
								<path
									d="M212 310 Q 341.0 310 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.28"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '23.5', strokeDasharray: '22.5 300' } as CSSProperties}
								/>
								<path
									d="M212 310 Q 341.0 310 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="0.5"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '14.5', strokeDasharray: '13.5 300' } as CSSProperties}
								/>
								<path
									d="M212 310 Q 341.0 310 470 180"
									fill="none"
									stroke="#FFFFFF"
									strokeWidth="6"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeOpacity="1"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '7', strokeDasharray: '6 300' } as CSSProperties}
								/>
								<rect x="10" y="28" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="70" y="56" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Email
								</text>
								<rect x="150" y="2" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="210" y="30" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Calendar
								</text>
								<rect x="290" y="36" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="350" y="64" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Invoices
								</text>
								<rect x="0" y="148" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="60" y="176" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Notes
								</text>
								<rect x="2" y="264" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="62" y="292" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Agreements
								</text>
								<rect x="152" y="288" width="120" height="44" rx="10" fill="#FFFFFF" />
								<text x="212" y="316" textAnchor="middle" fontSize="16" fontWeight="600" fill="#081624">
									Spreadsheets
								</text>
								<circle cx="490" cy="180" r="92" fill="none" stroke="#C9F7F4" strokeWidth="7" className="rs-ripple" />
								<circle cx="490" cy="180" r="92" fill="#65DADD" />
								<text x="490" y="174" textAnchor="middle" fontSize="23" fontWeight="700" fill="#081624">
									One client
								</text>
								<text x="490" y="202" textAnchor="middle" fontSize="23" fontWeight="700" fill="#081624">
									record
								</text>
							</svg>
						</div>
					</div>
				</div>
			</section>
			{/* What we did */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>We took the repeat work off the team.</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '24px' }}>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/reading-at-desk.jpg"
									alt="A man reads a document beside his laptop."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '70% 40%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>One place for client information</h3>
									<p style={S.text17}>Details from several systems now come together in the firm’s client database, so everyone sees the same history.</p>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img src="/2027/photos/operate-laptop-documents.jpg" alt="Colleagues review documents alongside a laptop." style={S.photoWide} loading="lazy" decoding="async" />
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Automations</h3>
									<p style={S.text17}>Notes get logged, workflows move forward and follow-ups go out without anyone doing it by hand. That’s more than 650 steps a month.</p>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/billing-paperwork.jpg"
									alt="Two people go over paperwork with a calculator."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '50% 40%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Invoice cleanup</h3>
									<p style={S.text17}>
										The team gets an alert when a client pays, when a payment fails and when a card expires. Unpaid invoices get automatic reminders, and a person is flagged at 14 days. A report tracks every outstanding invoice and
										subscription.
									</p>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img src="/2027/photos/team-reviewing-charts.jpg" alt="A team reviews printed charts." style={S.photoWide} loading="lazy" decoding="async" />
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Dashboards and reports</h3>
									<p style={S.text17}>The team gets a daily snapshot, a weekly operations report and a monthly dashboard.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What changed */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>More time for the work that matters.</h2>
						<div className="rs-questions" style={{ alignItems: 'stretch' }}>
							<div style={{ background: '#65DADD', borderRadius: '8px', padding: '42px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
								<blockquote style={{ margin: '0 0 20px', fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontSize: '40px', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
									“It feels like in one week we’re working a whole month.”
								</blockquote>
								<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.4 }}>
									<strong>Jake Johnson</strong>
									<br />
									COO, Roadmap Tax
								</p>
							</div>
							<div style={S.stack12}>
								<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '24px 26px', display: 'flex', gap: '20px' }}>
									<span style={{ background: '#081624', borderRadius: '50%', width: '54px', height: '54px', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										<Icon size={25} color="#65DADD">
											<path d="M5 22h14" />
											<path d="M5 2h14" />
											<path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
											<path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
										</Icon>
									</span>
									<div>
										<h3 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em' }}>Time back</h3>
										<p style={S.text17Loose}>The repeat work runs on its own, and nobody has to build the reports.</p>
									</div>
								</div>
								<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '24px 26px', display: 'flex', gap: '20px' }}>
									<span style={{ background: '#081624', borderRadius: '50%', width: '54px', height: '54px', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										<Icon size={25} color="#65DADD">
											<path d="M12 17V7" />
											<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
											<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
										</Icon>
									</span>
									<div>
										<h3 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em' }}>Unpaid invoices down 85%</h3>
										<p style={S.text17Loose}>It took about three months. The team worked through the old balances, and new ones get followed up on their own.</p>
									</div>
								</div>
								<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '24px 26px', display: 'flex', gap: '20px' }}>
									<span style={{ background: '#081624', borderRadius: '50%', width: '54px', height: '54px', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										<Icon size={25} color="#65DADD">
											<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
											<path d="M15 5.764v15" />
											<path d="M9 3.236v15" />
										</Icon>
									</span>
									<div>
										<h3 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em' }}>Services and priorities realigned</h3>
										<p style={S.text17Loose}>The dashboards showed where the team’s time was going. The firm used that to rework its services and pricing for 2027 around tax strategy.</p>
									</div>
								</div>
								<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '24px 26px', display: 'flex', gap: '20px' }}>
									<span style={{ background: '#081624', borderRadius: '50%', width: '54px', height: '54px', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										<Icon size={25} color="#65DADD">
											<path d="M12 8V4H8" />
											<rect width="16" height="12" x="4" y="8" rx="2" />
											<path d="M2 14h2" />
											<path d="M20 14h2" />
											<path d="M15 13v2" />
											<path d="M9 13v2" />
										</Icon>
									</span>
									<div>
										<h3 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em' }}>A team that uses AI</h3>
										<p style={S.text17Loose}>More than half the team now uses AI in its work, from tax strategy and client deliverables to scheduling, marketing and meeting notes.</p>
									</div>
								</div>
							</div>
						</div>
						<details style={{ background: '#FFFFFF', borderRadius: '8px', padding: '0 26px' }}>
							<summary style={{ cursor: 'pointer', fontSize: '20px', fontWeight: 600, padding: '22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
								How we measured
								<span className="rs-plus" style={S.tick}>
									<Icon size={18} width={2.6} color="#081624">
										<path d="M5 12h14" />
										<path d="M12 5v14" />
									</Icon>
								</span>
							</summary>
							<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.55, color: '#46566A', paddingBottom: '24px' }}>
								Unpaid invoices compare the outstanding balance before the reminder system with December 2026. The drop includes invoices that were collected, written off or voided. Same day is the typical time for new clients, as reported
								by the firm. Automated steps are monthly task counts from the firm’s Zapier account for November and December 2026. They don’t include work team members do with their own AI tools.
							</p>
						</details>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
