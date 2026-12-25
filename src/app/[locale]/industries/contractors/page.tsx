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
	return canonicalMetadata('/industries/contractors', locale, {
		title: 'Estimate Follow-Up and Website Help for Contractors',
		description: 'Keep every estimate moving while you’re on site, from the first request to the deposit and the handoff to the crew.',
	})
}

export default async function ContractorsPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-banner" style={{ minHeight: '700px' }}>
					<img src="/2027/photos/contractors-plans.jpg" alt="Two people study construction plans inside an unfinished room." className="rs-crop-plans rs-banner-photo" style={{ objectPosition: '60% 40%' }} fetchPriority="high" />
					<div className="rs-banner-shade" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(90deg, rgba(8,22,36,.96) 18%, rgba(8,22,36,.78) max(44%, 460px), rgba(8,22,36,.05) max(69%, 920px))' }} />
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
						<div className="rs-top-text" style={{ paddingBottom: '130px' }}>
							<h1 style={S.h1}>
								Keep quotes moving <em style={S.serifTeal}>while you’re on site.</em>
							</h1>
							<p style={S.lead}>Give every estimate a follow-up date and someone who owns the reply.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes rs-notes-banner" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(44%, calc(100% - 318px))', top: '58%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
									<path d="M20.7 3.3 9.34 14.66" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Estimate sent</strong>
								<span style={S.noteText}>Follow-up set for Friday</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(76%, calc(100% - 318px))', top: '44%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Customer replied</strong>
								<span style={S.noteText}>Reminders paused</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(60%, calc(100% - 318px))', top: '64%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M12 17V7" />
									<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
									<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Deposit paid</strong>
								<span style={S.noteText}>Ready to schedule</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(76%, calc(100% - 318px))', top: '44%' }}>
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
								<strong style={S.noteTitle}>Crew scheduled</strong>
								<span style={S.noteText}>Monday, 7 AM</span>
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
						<h2 style={S.h2}>Where jobs slip away</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Estimates go quiet</h3>
								<p style={S.tintText}>You sent it, you got busy, and nobody checked back.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
										<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>New requests wait</h3>
								<p style={S.tintText}>You’re on site, and the request sits in an inbox.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
										<path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
										<path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>The crew gets old details</h3>
								<p style={S.tintText}>The scope changed, but the schedule didn’t.</p>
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
							<h2 style={S.h2SmallLight}>A homeowner wants to change the scope.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="1 2" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Pause the reminders</strong>
										<span style={S.exampleText}>We route the reply to the estimator and stop the old follow-up schedule while the price changes.</span>
									</span>
								</button>
								<button type="button" data-lines="3" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Check the deposit request</strong>
										<span style={S.exampleText}>We match the deposit request to the accepted quote and flag any difference for your office.</span>
									</span>
								</button>
								<button type="button" data-lines="1" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Hand the job to the crew</strong>
										<span style={S.exampleText}>We connect your estimating and scheduling tools so the crew gets the approved scope without retyping it.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>Kitchen estimate</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Sent</span>
										<span style={S.statusValue}>Monday</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Customer reply</span>
										<span style={S.statusValue}>wants to change the scope</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Reminders</span>
										<span style={S.statusValue}>paused</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Waiting on</span>
										<span style={S.statusValue}>estimator</span>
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
									src="/2027/photos/grow-cafe-notes.jpg"
									alt="Two people compare notes at a café."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '42% 50%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Grow</h3>
									<p style={S.text17}>A website that shows the jobs you do, the area you cover and how to ask for an estimate. Advice and content for your Google listing.</p>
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
									<p style={S.text17}>Estimate requests in one place. Reminders that stop when the customer replies. Deposits, invoices and the handoff to the crew.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/operate')} style={S.textLink}>
											Explore Operate
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/laptop-on-workbench.jpg"
									alt="A laptop on a workbench beside hand tools."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '40% 50%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Your software</h3>
									<p style={S.text17}>We look at what you use to estimate, schedule and bill. We find what overlaps and which seats sit empty, then help you cut, switch or connect.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/operate')} style={S.textLink}>
											See what an audit covers
										</Link>
									</div>
								</div>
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
									Will customers get reminders after they’ve answered?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. We set the reminders to pause when a customer replies.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Can we keep the software we use now?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>In most cases, yes. We start with what you have and connect it where we can.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									How long should you wait to follow up after sending a quote?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Ask when they plan to decide, then check in the day after. If they didn’t say, two or three days is a good start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do you manage our Google listing?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>We advise you on setting it up and write content for it. You post the updates and reply to your reviews.</p>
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
							<PostCard href={to('/blog/quote-jobs-faster-practical-plan')} title={'How to Quote Jobs Faster: A Practical Plan for Service Businesses'} image="/2027/blog/quote-jobs-faster-practical-plan.jpg" />
							<PostCard
								href={to('/blog/stop-losing-jobs-slow-quotes-cut-estimating-time')}
								title={'Stop Losing Jobs While You Write Quotes: Cut Estimating From Days to Hours'}
								image="/2027/blog/stop-losing-jobs-slow-quotes-cut-estimating-time.jpg"
							/>
							<PostCard href={to('/blog/respond-in-5-minutes-or-lose-them-lead-follow-up')} title={'Respond in 5 Minutes or Lose Them: The Lead Follow-Up Truth'} image="/2027/blog/respond-in-5-minutes-or-lose-them-lead-follow-up.jpg" />
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
