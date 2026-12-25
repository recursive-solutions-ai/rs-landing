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
	return canonicalMetadata('/industries/professional-services', locale, {
		title: 'Referral and First-Call Help for Professional Services',
		description: 'We help your team acknowledge every referral, identify the service and arrange the next conversation.',
	})
}

export default async function ProfessionalServicesPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-banner rs-top-flip" style={{ minHeight: '700px' }}>
					<img src="/2027/photos/professional-client-meeting.jpg" alt="A client meeting across a conference table." className="rs-crop-meeting rs-banner-photo" style={{ objectPosition: '75% 30%', left: '-22%' }} fetchPriority="high" />
					<div className="rs-banner-shade" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(270deg, rgb(8,22,36) 24%, rgba(8,22,36,.76) max(44%, 460px), rgba(8,22,36,.05) max(54%, 660px))' }} />
					<svg aria-hidden="true" viewBox="0 0 1440 130" preserveAspectRatio="none" style={{ position: 'absolute', left: '0', bottom: '-1px', width: '100%', height: '130px' }}>
						<path d="M0 74 C 360 -10 900 150 1440 34 V131 H0 Z" fill="#F9F8F4" />
					</svg>
					<img
						src="/2027/ribbons/wave-bottom.webp"
						alt=""
						style={{ position: 'absolute', pointerEvents: 'none', left: '0', bottom: '-1px', width: '100%', height: '130px', objectFit: 'fill', filter: 'drop-shadow(0 -4px 14px rgba(8,22,36,.45))' }}
					/>
					<img
						src="/2027/ribbons/wave-bottom-light.webp"
						alt=""
						className="rs-light rs-loop rs-light-across"
						style={{ position: 'absolute', pointerEvents: 'none', left: '0', bottom: '-1px', width: '100%', height: '130px', objectFit: 'fill' }}
					/>
					<div className="rs-top-inner">
						<div className="rs-top-text rs-top-text-right" style={{ paddingBottom: '130px' }}>
							<nav aria-label="Breadcrumb" style={{ fontSize: '16px', color: '#DDE3E8' }}>
								<Link href={to('/industries')} style={S.breadcrumbLink}>
									Industries
								</Link>{' '}
								/ <span style={{ color: '#F9F8F4' }}>Professional services</span>
							</nav>
							<h1 style={S.h1}>
								Make the first conversation <em style={S.serifTeal}>easy.</em>
							</h1>
							<p style={S.lead}>A referral lands while you’re with a client. We help your team reply, match it to the right person and book the next call.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes rs-notes-banner" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(4%, calc(100% - 318px))', top: '60%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
									<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>New referral</strong>
								<span style={S.noteText}>Reply sent</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(20%, calc(100% - 318px))', top: '67%' }}>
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
								<strong style={S.noteTitle}>First call booked</strong>
								<span style={S.noteText}>Thursday, 2 PM</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(4%, calc(100% - 318px))', top: '60%' }}>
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
						<div className="rs-note rs-note-4" style={{ left: 'min(20%, calc(100% - 318px))', top: '67%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<circle cx="12" cy="12" r="10" />
									<path d="m16 9-5.5 5.5L8 12" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Client welcomed</strong>
								<span style={S.noteText}>Next steps sent</span>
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
			{/* Find your kind of firm */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>Find your kind of firm</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '32px' }}>
							<div style={S.stack14}>
								<img
									src="/2027/photos/tax-form.jpg"
									alt="A person checks a printed tax form beside a calculator."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '50% 55%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Tax and accounting</h3>
								<p style={S.text17Loose}>Coordinate intake, missing documents and review.</p>
								<div style={S.cardFoot}>
									<Link href={to('/industries/tax')} style={S.textLink}>
										See tax and accounting
									</Link>
								</div>
							</div>
							<div style={S.stack14}>
								<img
									src="/2027/photos/financial-bar-chart.jpg"
									alt="Two people discuss a printed bar chart."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '72% 50%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Financial services</h3>
								<p style={S.text17Loose}>Keep onboarding, reviews and service requests moving.</p>
								<div style={S.cardFoot}>
									<Link href={to('/industries/financial-services')} style={S.textLink}>
										See financial services
									</Link>
								</div>
							</div>
							<div style={S.stack14}>
								<img
									src="/2027/photos/consultants-drawing.jpg"
									alt="Colleagues mark a technical drawing with pencils and notes."
									style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '72% 50%', borderRadius: '6px' }}
									loading="lazy"
									decoding="async"
								/>
								<h3 style={S.h3}>Consultants</h3>
								<p style={S.text17Loose}>Get from a good first call to signed work.</p>
								<div style={S.cardFoot}>
									<Link href={to('/industries/consultants')} style={S.textLink}>
										See consultants
									</Link>
								</div>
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
							<h2 style={S.h2SmallLight}>A new introduction arrives during a client meeting.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="1 2" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Acknowledge the referral</strong>
										<span style={S.exampleText}>We set it up so the introduction is logged, someone is named to respond, and a backup gets a reminder if they’re away.</span>
									</span>
								</button>
								<button type="button" data-lines="0 3" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Prepare the first call</strong>
										<span style={S.exampleText}>The prospect’s question goes on the appointment, so your team picks up where the introduction left off.</span>
									</span>
								</button>
								<button type="button" data-lines="0" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Answer recurring questions</strong>
										<span style={S.exampleText}>We turn the questions your team hears most into short website answers you can share before the call.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>New introduction</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Asked about</span>
										<span style={S.statusValue}>business planning</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Responding</span>
										<span style={S.statusValue}>Maria</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Backup</span>
										<span style={S.statusValue}>Tom, tomorrow at 9 AM</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>First call</span>
										<span style={S.statusValue}>not booked yet</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What firms hand off */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>What firms like yours hand off</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '18px' }}>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
										<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
										<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
									</Icon>
								</span>
								New inquiries and referrals
							</div>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
										<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
										<path d="M14 2v5a1 1 0 0 0 1 1h5" />
										<path d="M10 9H8" />
										<path d="M16 13H8" />
										<path d="M16 17H8" />
									</Icon>
								</span>
								Agreements and invoices
							</div>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
										<path d="M10 21H2" />
										<path d="M10 3H7a2 2 0 0 0-2 2v16" />
										<path d="M14 12h.01" />
										<path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
										<path d="M22 21h-3" />
									</Icon>
								</span>
								Client onboarding
							</div>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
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
								Scheduling and reminders
							</div>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
										<path d="M13 21h8" />
										<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
									</Icon>
								</span>
								Website, blog and social content
							</div>
							<div
								className="rs-lift"
								style={{ background: '#D5F2F2', borderRadius: '8px', padding: '24px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '21px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}
							>
								<span style={{ background: '#081624', borderRadius: '50%', padding: '14px', display: 'flex' }}>
									<Icon size={25} color="#65DADD">
										<path d="M3 3v16a2 2 0 0 0 2 2h16" />
										<path d="M18 17V9" />
										<path d="M13 17V5" />
										<path d="M8 17v-3" />
									</Icon>
								</span>
								Weekly and monthly reports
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
									What kinds of firms do you work with?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Tax, financial, consulting and other firms run by their owner, usually 1 to 20 people.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									How much of our time will this take?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>We need someone who knows how the work runs today, quick answers while we build, and your approval before anything goes live.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Who will we work with?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>The people on our About page.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Where should we start?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>With the one step that keeps getting dropped, like the first reply to a new inquiry or the follow-up on an unpaid invoice.</p>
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
							<PostCard href={to('/blog/the-follow-up-nobody-owns-lead-automation')} title={'The Follow-Up Nobody Owns: Fixing Lead Leakage in Owner-Led Firms'} image="/2027/blog/the-follow-up-nobody-owns-lead-automation.jpg" />
							<PostCard href={to('/blog/connecting-service-workflows-stop-double-entry')} title={'Connecting Service Workflows: How Small Practices Stop Double Entry'} image="/2027/blog/connecting-service-workflows-stop-double-entry.jpg" />
							<PostCard
								href={to('/blog/professional-services-marketing-attribution')}
								title={'Professional Services Marketing: Why Nobody Can Tell You What Your Budget Brought In'}
								image="/2027/blog/professional-services-marketing-attribution.jpg"
							/>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
