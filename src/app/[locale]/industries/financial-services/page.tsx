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
	return canonicalMetadata('/industries/financial-services', locale, {
		title: 'Client Onboarding and Marketing Help for Financial Firms',
		description: 'Keep onboarding, reviews and service requests moving, with your firm’s review built in.',
	})
}

export default async function FinancialServicesPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top" style={{ minHeight: '660px' }}>
					<div className="rs-top-photo">
						<div className="rs-top-crop">
							<img src="/2027/photos/financial-bar-chart.jpg" alt="Two people discuss a printed bar chart." style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '70% 50%', display: 'block' }} fetchPriority="high" />
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text">
							<nav aria-label="Breadcrumb" style={{ fontSize: '16px', color: '#DDE3E8' }}>
								<Link href={to('/industries')} style={S.breadcrumbLink}>
									Industries
								</Link>{' '}
								/{' '}
								<Link href={to('/industries/professional-services')} style={S.breadcrumbLink}>
									Professional services
								</Link>{' '}
								/ <span style={{ color: '#F9F8F4' }}>Financial services</span>
							</nav>
							<h1 style={S.h1}>
								Keep every client’s <em style={S.serifTeal}>next step moving.</em>
							</h1>
							<p style={S.lead}>Organize onboarding, reviews and service requests so nothing waits on someone’s&nbsp;memory.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(60%, calc(100% - 318px))', top: '8%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M13 21h8" />
									<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Transfer form signed</strong>
								<span style={S.noteText}>Checklist updated</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(76%, calc(100% - 318px))', top: '70%' }}>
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
								<strong style={S.noteTitle}>Annual review booked</strong>
								<span style={S.noteText}>Thursday, 10 AM</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(58%, calc(100% - 318px))', top: '76%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
									<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Client request</strong>
								<span style={S.noteText}>Assigned, due Friday</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(76%, calc(100% - 318px))', top: '70%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<circle cx="12" cy="12" r="10" />
									<path d="m16 9-5.5 5.5L8 12" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>New account open</strong>
								<span style={S.noteText}>Welcome steps sent</span>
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
						<h2 style={S.h2}>Where advisory firms get stuck</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
										<path d="M14 2v5a1 1 0 0 0 1 1h5" />
										<path d="m14.5 12.5-5 5" />
										<path d="m9.5 12.5 5 5" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Paperwork comes back</h3>
								<p style={S.tintText}>One missing signature holds up the whole account.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
										<circle cx="12" cy="12" r="3" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Reviews depend on memory</h3>
								<p style={S.tintText}>Nobody can see at a glance which clients are due.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
										<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Requests live in an inbox</h3>
								<p style={S.tintText}>A client asks for something, and only one person knows about it.</p>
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
							<h2 style={S.h2SmallLight}>A client agrees to move an account to your firm.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="0 3 4" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Start the checklist</strong>
										<span style={S.exampleText}>We set up the workflow so every step has an owner and a due date.</span>
									</span>
								</button>
								<button type="button" data-lines="1" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Follow up on what’s missing</strong>
										<span style={S.exampleText}>We set reminders for the forms and signatures still outstanding.</span>
									</span>
								</button>
								<button type="button" data-lines="1 4" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Prepare the next review</strong>
										<span style={S.exampleText}>We set up a short list of open items for the advisor before the meeting.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>New account</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Application</span>
										<span style={S.statusValue}>done</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Signatures</span>
										<span style={S.statusValue}>waiting on client</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Transfer form</span>
										<span style={S.statusValue}>sent</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Owner</span>
										<span style={S.statusValue}>advisor support</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Due</span>
										<span style={S.statusValue}>Friday</span>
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
									<p style={S.text17}>A website with a page for each service. A blog in plain English, with your firm’s review built in before anything is published.</p>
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
									<p style={S.text17}>Checklists for new clients and accounts, each with an owner and a due date. Reminders for missing forms. A weekly list of what’s stuck.</p>
									<div style={S.cardFoot}>
										<Link href={to('/services/operate')} style={S.textLink}>
											Explore Operate
										</Link>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img src="/2027/photos/laptop-keyboard.jpg" alt="Hands on a laptop keyboard." style={S.photoWide} loading="lazy" decoding="async" />
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Your software</h3>
									<p style={S.text17}>We audit what you pay for: what you use, what overlaps and which seats sit empty. Then we help you cut, switch or connect.</p>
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
			{/* Result */}
			<section style={S.sectionBlue}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<p style={{ margin: '0', fontSize: '19px', fontWeight: 700, color: '#65DADD' }}>Roadmap Tax</p>
							<div>
								<p style={{ margin: '0', fontSize: 'clamp(60px, 7vw, 100px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>Same day</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>from booked to signed and paid at a tax strategy firm</p>
							</div>
							<Link href={to('/use-cases/roadmap-tax')} style={S.textLinkTeal}>
								See the Roadmap project
							</Link>
						</div>
						<div>
							<div style={{ position: 'relative', padding: '0 0 70px 0' }}>
								<div style={S.panel}>
									<div style={S.browserBar}>
										<span style={S.browserDot} />
										<span style={S.browserDot} />
										<span style={S.browserDotTeal} />
									</div>
									<img src="/2027/clients/roadmap-tax.jpg" alt="The Roadmap Tax homepage." style={S.screenshot} loading="lazy" decoding="async" />
								</div>
								<div style={{ position: 'absolute', right: '-18px', bottom: '0', width: '56%' }}>
									<div style={S.panel}>
										<div style={S.browserBar}>
											<span style={S.browserDot} />
											<span style={S.browserDot} />
											<span style={S.browserDotTeal} />
										</div>
										<img src="/2027/clients/roadmap-tax-services.jpg" alt="The services section of the Roadmap Tax website." style={S.screenshot} loading="lazy" decoding="async" />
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
									Do you give investment advice?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. We set up how the work moves. Your advisors make the recommendations.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Who handles compliance?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Your firm does. We build your review step into the process so nothing goes out without it.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do you need access to client accounts?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Only what the job needs. We agree on it with you before we start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Will it work with our client database?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Tell us which one you use. We’ll look at it and tell you what’s possible before we start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									How will we know where a client stands?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>You get a short list of open items, who owns each one and when it’s due.</p>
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
							<PostCard href={to('/blog/client-check-in-cadence-service-businesses')} title={'How Often Should You Check In With Clients? A Cadence That Keeps Them'} image="/2027/blog/client-check-in-cadence-service-businesses.jpg" />
							<PostCard
								href={to('/blog/wealth-management-client-onboarding-automation')}
								title={'What If Every Client Got a 5-Star Onboarding Without Your Team Lifting a Finger?'}
								image="/2027/blog/wealth-management-client-onboarding-automation.jpg"
							/>
							<PostCard href={to('/blog/7-minutes-answer-one-client-question')} title={'It Takes 7 Minutes to Answer One Client Question (Here’s Why)'} image="/2027/blog/7-minutes-answer-one-client-question.jpg" />
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
