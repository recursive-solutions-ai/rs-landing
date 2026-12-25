import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/services/launch', locale, {
		title: 'Launch Your Business: Website, Software and First Client',
		description: 'Define your services, build your website and choose the right software before you open.',
	})
}

export default async function LaunchPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top" style={{ minHeight: '660px' }}>
					<div className="rs-top-photo">
						<div className="rs-top-crop">
							<img src="/2027/photos/launch-florist.jpg" alt="A florist arranges flowers in her shop." style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 50%', display: 'block' }} fetchPriority="high" />
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text">
							<h1 style={S.h1}>
								Start with everything <em style={S.serifTeal}>in place.</em>
							</h1>
							<p style={S.lead}>Get the website, the software and the first-client steps ready before you open.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(57%, calc(100% - 318px))', top: '70%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<circle cx="12" cy="12" r="10" />
									<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
									<path d="M2 12h20" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Website live</strong>
								<span style={S.noteText}>Contact form tested</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(78%, calc(100% - 318px))', top: '9%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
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
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Booking page ready</strong>
								<span style={S.noteText}>Synced to your calendar</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(77%, calc(100% - 318px))', top: '64%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M13 21h8" />
									<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Agreement ready</strong>
								<span style={S.noteText}>Goes out after booking</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(57%, calc(100% - 318px))', top: '70%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<circle cx="12" cy="12" r="10" />
									<path d="m16 9-5.5 5.5L8 12" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Test client complete</strong>
								<span style={S.noteText}>You’re ready to open</span>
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
			{/* This is for you if */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
						<h2 style={S.h2}>This is for you if</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You’re opening a new business.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You’re adding a service and want it set up right from the start.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You’re already open, but everything is held together by hand.</span>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What we can help with */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2}>What we can help with</h2>
							<p style={{ margin: '0', lineHeight: 1.55, color: '#46566A', fontSize: '20px' }}>Start with one piece or hand us all of it. You decide.</p>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
							<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '24px' }}>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/advisor-and-client.jpg"
										alt="An advisor walks a client through a printed page."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '60% 30%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Your services</h3>
										<p style={S.text17}>We help you define what you sell, who it’s for and how to explain it.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img src="/2027/photos/owner-building-website.jpg" alt="A business owner works on his website at a desk." style={S.photoWide} loading="lazy" decoding="async" />
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Your website</h3>
										<p style={S.text17}>We design and build a site that reflects your business and gives people one clear way to reach you.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/shop-owner-phone.jpg"
										alt="A shop owner checks her phone beside a laptop and stock."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '60% 50%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Your software</h3>
										<p style={S.text17}>New business? We help you pick a few tools that work together. Already paying for software? We audit it and show you what to cut.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/handshake.jpg"
										alt="Two people shake hands across a desk."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '60% 40%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Your first client</h3>
										<p style={S.text17}>We can set up booking, the agreement and the first invoice, then test it all before you open.</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* How it works */}
			<section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(#EDF1F4 14px, #081624 14px)', color: '#F9F8F4' }}>
				<div aria-hidden="true" style={S.blueGlow} />
				<svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" style={S.waveShade}>
					<path d="M0 -6 H1440 V22 C 1080 100 420 -30 0 58 Z" fill="#EDF1F4" />
				</svg>
				<div aria-hidden="true" className="rs-lights" style={S.wave}>
					<img src="/2027/ribbons/wave-top.webp" alt="" style={S.waveImage} loading="lazy" decoding="async" />
					<img src="/2027/ribbons/wave-top-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} loading="lazy" decoding="async" />
				</div>
				<div style={S.wrapUnderWave}>
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2Light}>How it works</h2>
							<p style={S.text20Light}>We skip any step you don’t need.</p>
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
									<linearGradient id="rs-g1" x1="0" y1="0" x2="1" y2="1">
										<stop offset="0" stopColor="#2E6BD6" />
										<stop offset="0.55" stopColor="#65DADD" />
										<stop offset="1" stopColor="#2FD3B0" />
									</linearGradient>
								</defs>
								<path d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38" stroke="url(#rs-g1)" strokeWidth="7" />
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.28"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '16', strokeDasharray: '15 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.5"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '10', strokeDasharray: '9 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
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
									<h3 style={S.stepTitle}>Decide what you sell</h3>
									<p style={S.text17Light}>We work through your services, who they’re for and how to explain them.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>2</span>
									<h3 style={S.stepTitle}>Build the website</h3>
									<p style={S.text17Light}>You see it before it goes live and tell us what to change.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>3</span>
									<h3 style={S.stepTitle}>Set up the software</h3>
									<p style={S.text17Light}>We connect booking, agreements and invoices.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>4</span>
									<h3 style={S.stepTitle}>Run a test client</h3>
									<p style={S.text17Light}>We go through every step as if we were your first client, then fix what breaks.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What you get, what we need */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '24px' }}>
						<div style={{ background: '#65DADD', borderRadius: '8px', padding: '40px' }}>
							<h3 style={{ margin: '0 0 22px', fontSize: '32px', letterSpacing: '-0.03em', fontWeight: 600 }}>What you can end up with</h3>
							<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '19px', lineHeight: 1.45 }}>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>A live website that explains what you do</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Booking, agreements and invoices that work together</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>A tested path from first contact to first payment</span>
								</li>
							</ul>
						</div>
						<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '40px' }}>
							<h3 style={{ margin: '0 0 22px', fontSize: '32px', letterSpacing: '-0.03em', fontWeight: 600 }}>What we need from you</h3>
							<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '19px', lineHeight: 1.45 }}>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>What you do and who you want to work with</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>Access to any tools you already use</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>Quick feedback while we build</span>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>
			{/* Result */}
			<section style={S.sectionBlue}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<p style={{ margin: '0', fontSize: '19px', fontWeight: 700, color: '#65DADD' }}>Valxcore</p>
							<div>
								<p style={{ margin: '0', fontSize: 'clamp(60px, 7vw, 100px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>1 week</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>to build the website for a consulting firm that had just opened</p>
							</div>
							<Link href={to('/use-cases/valxcore')} style={S.textLinkTeal}>
								See the Valxcore project
							</Link>
						</div>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/valxcore.jpg" alt="The Valxcore homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Common questions */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div className="rs-questions">
						<div style={S.stack20}>
							<h2 style={S.h2}>Common questions</h2>
							<p style={S.text18}>Don’t see yours? Ask us.</p>
							<div>
								<Link href={to('/contact')} style={S.button}>
									Talk to our team
								</Link>
							</div>
						</div>
						<div style={S.stack12}>
							<details open style={S.faq}>
								<summary style={S.faqQuestion}>
									How long does a website take?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Usually about two weeks to build once we have your content. Quick feedback keeps it on track.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									What does it cost?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>It depends on what you need. We agree on the scope and the price in writing before any work starts.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									I already have a website. Do I have to start over?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Not always. We’ll look at what you have and tell you if it’s worth keeping.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									What happens after we launch?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Your choice. We can hand it over, or stay on to maintain and improve it.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do you handle the legal or tax setup?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. An attorney or tax professional should handle that part. We’ll set up everything around it.</p>
							</details>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
