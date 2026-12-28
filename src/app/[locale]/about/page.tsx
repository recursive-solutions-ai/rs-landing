import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { S } from '@/components/rs/styles'
import { TeamCards } from '@/components/rs/Team'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/about', locale, {
		title: 'Meet the Team: Recursive Solutions',
		description: 'A small remote team that helps owners across the US launch, grow and set up how the work gets done.',
	})
}

export default async function AboutPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-still" style={{ minHeight: '660px' }}>
					<div className="rs-top-photo">
						<div className="rs-top-crop">
							<img
								src="/2027/photos/about-table.jpg"
								alt="Four people work around a table with a laptop, a tablet and printed pages."
								style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '34% 50%', display: 'block' }}
								fetchPriority="high"
							/>
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text">
							<h1 style={S.h1}>
								A small team that <em style={S.serifTeal}>builds it&nbsp;with&nbsp;you.</em>
							</h1>
							<p style={S.lead}>Recursive Solutions helps small businesses launch, grow and set up how the work gets done. We’re a remote team, and we work with owners across the US.</p>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true" />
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
			{/* Why we care */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<h2 style={S.h2}>Good owners get buried in everything around the work.</h2>
							<p style={{ margin: '0', lineHeight: 1.55, color: '#46566A', fontSize: '20px' }}>
								You started the business because you’re good at something. Then came the website, the invoices, the follow-ups and the reports. They pile up after hours, and finding the next client waits.
							</p>
							<p style={{ margin: '0', lineHeight: 1.55, color: '#46566A', fontSize: '20px' }}>
								Bigger companies have whole departments for that. We think a small business should have a team it can hand that work to, one that explains things plainly and stays until it runs.
							</p>
						</div>
						<div>
							<img
								src="/2027/photos/print-shop-owner.jpg"
								alt="A shop owner works at his computer in his print shop."
								style={{ display: 'block', width: '100%', aspectRatio: '1 / .82', objectFit: 'cover', objectPosition: '55% 40%', borderRadius: '8px' }}
								loading="lazy"
								decoding="async"
							/>
						</div>
					</div>
				</div>
			</section>
			{/* What we do */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>What we do</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '32px' }}>
							<div style={S.stack14}>
								<img
									src="/2027/photos/launch-florist.jpg"
									alt="A florist arranges flowers in her shop."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '38% 45%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Launch</h3>
								<p style={S.text17Loose}>Get a new business or service ready, from what you sell to your first client.</p>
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
								<p style={S.text17Loose}>Help more of the right people find you, and show you what’s working.</p>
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
								<p style={S.text17Loose}>Set up the systems that keep work moving, so it doesn’t all depend on you.</p>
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
			{/* The team */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>Who you’ll work with</h2>
						<TeamCards />
					</div>
				</div>
			</section>
			{/* Our experience */}
			<section style={S.sectionBlue}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
						<h2 style={{ margin: '0', fontSize: 'clamp(32px, 4vw, 54px)', lineHeight: 1.06, letterSpacing: '-0.04em', fontWeight: 600, textWrap: 'balance', color: '#FFFFFF' }}>What we’ve done so far</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '40px' }}>
							<div style={{ borderTop: '2px solid #65DADD', paddingTop: '18px' }}>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(72px, 8vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.06em', fontWeight: 600, color: '#FFFFFF' }}>
									8
								</p>
								<p style={{ margin: '10px 0 0', fontSize: '18px', lineHeight: 1.45, color: '#E4EBF1' }}>client websites built, from a family café to a forensic construction firm.</p>
							</div>
							<div style={{ borderTop: '2px solid #65DADD', paddingTop: '18px' }}>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(72px, 8vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.06em', fontWeight: 600, color: '#FFFFFF' }}>
									650+
								</p>
								<p style={{ margin: '10px 0 0', fontSize: '18px', lineHeight: 1.45, color: '#E4EBF1' }}>automated steps a month, running behind one tax strategy firm.</p>
							</div>
							<div style={{ borderTop: '2px solid #65DADD', paddingTop: '18px' }}>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(72px, 8vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.06em', fontWeight: 600, color: '#FFFFFF' }}>
									749
								</p>
								<p style={{ margin: '10px 0 0', fontSize: '18px', lineHeight: 1.45, color: '#E4EBF1' }}>posts published in four languages for one education platform.</p>
							</div>
						</div>
						<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '18px', borderTop: '1px solid #2B5A85', paddingTop: '26px' }}>
							<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#E4EBF1', maxWidth: '760px' }}>Tax firms, a manufacturer, an education platform, a family café and a consulting firm that had just opened.</p>
							<Link href={to('/our-work')} style={S.button}>
								See our work
							</Link>
						</div>
					</div>
				</div>
			</section>
			{/* How we work with you */}
			<section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(#123A5E 14px, #081624 14px)', color: '#F9F8F4' }}>
				<div aria-hidden="true" style={S.blueGlow} />
				<svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" style={S.waveShade}>
					<path d="M0 -6 H1440 V22 C 1080 100 420 -30 0 58 Z" fill="#123A5E" />
				</svg>
				<div aria-hidden="true" className="rs-lights" style={S.wave}>
					<img src="/2027/ribbons/wave-top.webp" alt="" style={S.waveImage} loading="lazy" decoding="async" />
					<img src="/2027/ribbons/wave-top-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} loading="lazy" decoding="async" />
				</div>
				<div style={S.wrapUnderWave}>
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2Light}>How we work with you</h2>
						</div>
						<div className="rs-lights" style={{ position: 'relative' }}>
							<svg
								aria-hidden="true"
								className="rs-desktop-only"
								viewBox="0 0 1136 80"
								preserveAspectRatio="none"
								fill="none"
								style={{ position: 'absolute', pointerEvents: 'none', left: '0', top: '0', width: '100%', height: '80px', overflow: 'visible' }}
							>
								<defs>
									<linearGradient id="rs-g5" x1="0" y1="0" x2="1" y2="1">
										<stop offset="0" stopColor="#2E6BD6" />
										<stop offset="0.55" stopColor="#65DADD" />
										<stop offset="1" stopColor="#2FD3B0" />
									</linearGradient>
								</defs>
								<path d="M31 38 C 171 -8 279 -8 419 38 C 559 84 667 84 807 38 C 925 -8 1018 -8 1136 38" stroke="url(#rs-g5)" strokeWidth="7" />
								<path
									d="M31 38 C 171 -8 279 -8 419 38 C 559 84 667 84 807 38 C 925 -8 1018 -8 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.28"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '16', strokeDasharray: '15 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 171 -8 279 -8 419 38 C 559 84 667 84 807 38 C 925 -8 1018 -8 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.5"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '10', strokeDasharray: '9 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 171 -8 279 -8 419 38 C 559 84 667 84 807 38 C 925 -8 1018 -8 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="1"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '5', strokeDasharray: '4 300' } as CSSProperties}
								/>
							</svg>
							<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '28px' }}>
								<div style={S.step}>
									<span style={S.stepNumber}>1</span>
									<h3 style={S.stepTitle}>We start with one problem</h3>
									<p style={S.text17Light}>You don’t need a plan. We’ll tell you where we’d begin.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>2</span>
									<h3 style={S.stepTitle}>We agree before we build</h3>
									<p style={S.text17Light}>You know the scope and the price first.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>3</span>
									<h3 style={S.stepTitle}>We show you the progress</h3>
									<p style={S.text17Light}>You can see what’s done and what’s next.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
