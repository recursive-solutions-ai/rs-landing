import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/rs/Icon'
import { PostCard } from '@/components/rs/PostCard'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/startups', locale, {
		title: 'Website, Booking and Billing Setup for New Businesses',
		description: 'Define your services, launch your website and set up the software to book, onboard and bill your first client.',
	})
}

export default async function StartupsPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top" style={{ minHeight: '660px' }}>
					<div className="rs-top-photo">
						<div className="rs-top-crop">
							<img
								src="/2027/photos/startups-cafe-team.jpg"
								alt="Three café workers review a laptop together."
								style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 50%', display: 'block' }}
								fetchPriority="high"
							/>
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text">
							<h1 style={S.h1}>
								Be ready for <em style={S.serifTeal}>your first client.</em>
							</h1>
							<p style={S.lead}>Define your services, launch your website and set up the software to book, onboard and bill.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(59%, calc(100% - 318px))', top: '6%' }}>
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
						<div className="rs-note rs-note-2" style={{ left: 'min(77%, calc(100% - 318px))', top: '78%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
									<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>First inquiry</strong>
								<span style={S.noteText}>Reply sent</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(59%, calc(100% - 318px))', top: '6%' }}>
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
								<strong style={S.noteTitle}>First booking</strong>
								<span style={S.noteText}>Tuesday, 11 AM</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(77%, calc(100% - 318px))', top: '78%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M12 17V7" />
									<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
									<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>First payment in</strong>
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
			{/* Where it gets stuck */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>Where new businesses get stuck</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Everything feels urgent</h3>
								<p style={S.tintText}>It’s hard to tell what has to be ready and what can wait.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
										<path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
										<path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>The software piles up</h3>
								<p style={S.tintText}>Every new problem seems to need another subscription.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="m16.5 16.5 5 5" />
										<path d="M2 21a8 8 0 0 1 11.531-7.18" />
										<path d="m21.5 16.5-5 5" />
										<circle cx="10" cy="8" r="5" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>The first client finds the gaps</h3>
								<p style={S.tintText}>The agreement isn’t ready, or there’s no easy way to pay.</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Example (click the steps) */}
			<section data-steps="" style={S.sectionWhiteToNavy}>
				<div aria-hidden="true" style={S.blueGlow} />
				<svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" style={S.waveShade}>
					<path d="M0 -6 H1440 V22 C 1080 100 420 -30 0 58 Z" fill="#F9F8F4" />
				</svg>
				<div aria-hidden="true" className="rs-lights" style={S.wave}>
					<img src="/2027/ribbons/wave-top.webp" alt="" style={S.waveImage} loading="lazy" decoding="async" />
					<img src="/2027/ribbons/wave-top-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} loading="lazy" decoding="async" />
				</div>
				<div style={S.wrapUnderWave}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<h2 style={S.h2SmallLight}>Someone wants to hire you this week.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="2" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Confirm the booking</strong>
										<span style={S.exampleText}>We set up scheduling so they get a time and know what happens next.</span>
									</span>
								</button>
								<button type="button" data-lines="3" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Send the agreement</strong>
										<span style={S.exampleText}>We connect your agreement so it goes out with the right name and services.</span>
									</span>
								</button>
								<button type="button" data-lines="4" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Collect the first payment</strong>
										<span style={S.exampleText}>We set up invoicing so you get paid without chasing.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>Before you open</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Services</span>
										<span style={S.statusValue}>ready</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Website</span>
										<span style={S.statusValue}>ready</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Booking</span>
										<span style={S.statusValue}>ready</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Agreement</span>
										<span style={S.statusValue}>in review</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Test invoice</span>
										<span style={S.statusValue}>sent</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What we can set up */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>What we can set up</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/launch-florist.jpg"
									alt="A florist arranges flowers in her shop."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '38% 45%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Launch</h3>
									<p style={S.text17}>Your services, your website and the few tools you need to start.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/launch')} style={S.textLink}>
											Explore Launch
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/grow-cafe-notes.jpg"
									alt="Two people compare notes at a café."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '42% 50%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Grow</h3>
									<p style={S.text17}>The first blog posts and social content, once you’re ready for more clients.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/grow')} style={S.textLink}>
											Explore Grow
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img src="/2027/photos/operate-laptop-documents.jpg" alt="Colleagues review documents alongside a laptop." style={S.photoWide} loading="lazy" decoding="async" />
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Operate</h3>
									<p style={S.text17}>Onboarding, billing and reports, once you have clients to keep up with.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/operate')} style={S.textLink}>
											Explore Operate
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Result */}
			<section style={S.sectionBlue}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<p style={{ margin: '0', fontSize: '19px', fontWeight: 700, color: '#65DADD' }}>My Little Paris</p>
							<div>
								<p style={{ margin: '0', fontSize: 'clamp(72px, 9.5vw, 136px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>2.7×</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>Google search appearances for a family café after we rebuilt its website</p>
							</div>
							<Link href={to('/use-cases/my-little-paris')} style={S.textLinkTeal}>
								See the café project
							</Link>
						</div>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/my-little-paris.jpg" alt="The rebuilt My Little Paris homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Common questions */}
			<section style={S.sectionWhite}>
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
									What should I set up first?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>What you sell, a way to reach you and a way to get paid. The rest can wait until you have clients.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do I need a lot of software?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. We help you pick the few tools you need and skip the rest.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Is it too early to talk to you?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. If you know what you want to sell, that’s enough to start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									How long until I’m ready to open?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>It depends on how much is already decided. The website usually takes about two weeks to build once we have your content.</p>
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
			{/* From the blog */}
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
							<PostCard
								href={to('/blog/5-systems-every-service-business-actually-needs')}
								title={'The 5 Systems Every Service Business Actually Needs (and the 9 You Can Cut)'}
								image="/2027/blog/5-systems-every-service-business-actually-needs.jpg"
							/>
							<PostCard href={to('/blog/if-its-not-written-down-you-cant-automate-it')} title={'If It’s Not Written Down, You Can’t Automate It'} image="/2027/blog/if-its-not-written-down-you-cant-automate-it.jpg" />
							<PostCard href={to('/blog/automate-or-hire-service-business-decision')} title={'Automate or Hire? How to Make the Right Call for Your Service Business'} image="/2027/blog/automate-or-hire-service-business-decision.jpg" />
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
