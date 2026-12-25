import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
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
	return canonicalMetadata('/industries/consultants', locale, {
		title: 'Proposals, Onboarding and Marketing Help for Consultants',
		description: 'Get from a good first call to signed work, and start every client the same way.',
	})
}

export default async function ConsultantsPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '700px' }}>
					<div className="rs-top-inner">
						<div className="rs-top-grid">
							<div style={S.topText}>
								<nav aria-label="Breadcrumb" style={{ fontSize: '16px', color: '#DDE3E8' }}>
									<Link href={to('/industries')} style={S.breadcrumbLink}>
										Industries
									</Link>{' '}
									/{' '}
									<Link href={to('/industries/professional-services')} style={S.breadcrumbLink}>
										Professional services
									</Link>{' '}
									/ <span style={{ color: '#F9F8F4' }}>Consultants</span>
								</nav>
								<h1 style={S.h1}>
									Get from a good first call to <em style={S.serifTeal}>signed work.</em>
								</h1>
								<p style={S.lead}>Keep proposals moving and start new clients the same way every time.</p>
								<div style={{ paddingTop: '6px' }}>
									<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
										Talk to our team
									</Link>
								</div>
							</div>
							<div style={S.topSide}>
								<div className="rs-scene" style={{ position: 'relative', maxWidth: '540px', margin: '0 auto' }}>
									<div style={{ position: 'relative', aspectRatio: '1 / 1' }}>
										<img
											src="/2027/photos/consultants-drawing.jpg"
											alt="Colleagues mark a technical drawing with pencils and notes."
											style={{ position: 'absolute', left: '11%', top: '11%', width: '78%', height: '78%', borderRadius: '50%', objectFit: 'cover' }}
											fetchPriority="high"
										/>
										<img src="/2027/ribbons/ring.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.5))' }} />
										<svg aria-hidden="true" viewBox="0 0 1100 1100" className="rs-light rs-loop" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }}>
											<defs>
												<filter id="rs-lt4b" filterUnits="userSpaceOnUse" x="-150" y="-150" width="1400" height="1400">
													<feGaussianBlur stdDeviation="22" />
												</filter>
												<mask id="rs-lt4" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="1100">
													<g>
														<g filter="url(#rs-lt4b)">
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.2"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '27', strokeDasharray: '27 73' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.3"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '19', strokeDasharray: '19 81' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.42"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '12', strokeDasharray: '12 88' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.75"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '6', strokeDasharray: '6 94' } as CSSProperties}
															/>
														</g>
													</g>
												</mask>
											</defs>
											<image href="/2027/ribbons/ring-light.webp" x="0" y="0" width="1100" height="1100" mask="url(#rs-lt4)" />
										</svg>
									</div>
									<div className="rs-notes" aria-hidden="true">
										<div className="rs-note rs-note-1" style={{ left: 'min(23%, calc(100% - 318px))', top: '1%' }}>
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
												<strong style={S.noteTitle}>Proposal sent</strong>
												<span style={S.noteText}>Check-in set for Friday</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
										<div className="rs-note rs-note-2" style={{ left: 'min(56%, calc(100% - 318px))', top: '38%' }}>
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
										<div className="rs-note rs-note-3" style={{ left: 'min(31%, calc(100% - 318px))', top: '86%' }}>
											<span style={S.noteIcon}>
												<Icon size={21} width={2.2} color="#65DADD">
													<path d="M12 17V7" />
													<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
													<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
												</Icon>
											</span>
											<span style={S.shrink}>
												<strong style={S.noteTitle}>First invoice paid</strong>
												<span style={S.noteText}>Receipt sent</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
										<div className="rs-note rs-note-4" style={{ left: 'min(-10%, calc(100% - 318px))', top: '44%' }}>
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
												<strong style={S.noteTitle}>First meeting booked</strong>
												<span style={S.noteText}>Monday, 9 AM</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
									</div>
								</div>
							</div>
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
						<h2 style={S.h2}>Where consultants get stuck</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
										<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Every proposal starts from scratch</h3>
								<p style={S.tintText}>You rewrite the same one, and it goes out late.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<circle cx="12" cy="12" r="10" />
										<path d="M12 6v6l4 2" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Follow-up waits</h3>
								<p style={S.tintText}>You’re busy with clients, so a good lead goes quiet.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M15 6a9 9 0 0 0-9 9V3" />
										<circle cx="18" cy="6" r="3" />
										<circle cx="6" cy="18" r="3" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Every client starts differently</h3>
								<p style={S.tintText}>The agreement, the invoice and the first meeting happen in a new order each time.</p>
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
							<h2 style={S.h2SmallLight}>Someone asks for a proposal after a good first call.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="0" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Send the proposal</strong>
										<span style={S.exampleText}>We set up a template from your services, so you only change the details.</span>
									</span>
								</button>
								<button type="button" data-lines="1" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Follow up on time</strong>
										<span style={S.exampleText}>We set a reminder for the day you want to check in.</span>
									</span>
								</button>
								<button type="button" data-lines="2 3" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Start the work</strong>
										<span style={S.exampleText}>We connect the steps so the agreement, the invoice and the first meeting follow each other.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>Proposal</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Sent</span>
										<span style={S.statusValue}>Tuesday</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Check in</span>
										<span style={S.statusValue}>Friday</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Agreement</span>
										<span style={S.statusValue}>ready to send</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>First invoice</span>
										<span style={S.statusValue}>goes out when signed</span>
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
									<p style={S.text17}>A website that explains what you do to someone who was just told to call you.</p>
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
									<p style={S.text17}>Blog and social content built on the questions your clients ask.</p>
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
									<p style={S.text17}>Proposals, agreements, invoices and scheduling that work together.</p>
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
									Do we have to change our software?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Not by default. We start with what you have and connect it where we can.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									What if we only need one thing fixed?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>That’s a project. We agree on scope and price before we start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									My work comes from referrals. Do I need a website?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Yes, but it has a smaller job. Someone who was just told to call you will look you up first. The site should show they have the right person and make it easy to reach you.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Will the content sound like me?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>That’s the goal. We start from how you already explain your work, and you approve every piece.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									I work alone. Is this too much?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. We start with the one step that takes the most time.</p>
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
							<PostCard href={to('/blog/engineering-firm-operations-principal-bottleneck')} title={'Engineering Firm Operations: Stop Bottlenecking Every Proposal'} image="/2027/blog/engineering-firm-operations-principal-bottleneck.jpg" />
							<PostCard href={to('/blog/consulting-firm-partner-delivery-bottleneck')} title={'Consulting Firm Operations: Fixing the Partner Delivery Bottleneck'} image="/2027/blog/consulting-firm-partner-delivery-bottleneck.jpg" />
							<PostCard href={to('/blog/clean-crm-data-first-step-small-firms-skip')} title={'Why Clean CRM Data Comes First: The Step Small Practices Skip'} image="/2027/blog/clean-crm-data-first-step-small-firms-skip.jpg" />
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
