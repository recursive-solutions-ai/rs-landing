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
	return canonicalMetadata('/industries/tax', locale, {
		title: 'Intake, Billing and Marketing Help for Tax and Accounting Firms',
		description: 'We set up intake, reminders, invoices and a website that helps clients find your firm.',
	})
}

export default async function TaxPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-flip" style={{ minHeight: '680px' }}>
					<div className="rs-top-photo rs-top-photo-left">
						<div className="rs-top-crop">
							<img
								src="/2027/photos/tax-form.jpg"
								alt="A person checks a printed tax form beside a calculator."
								style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 60%', display: 'block', transform: 'scaleX(-1)' }}
								fetchPriority="high"
							/>
						</div>
						<img src="/2027/ribbons/curve.webp" alt="" className="rs-top-ribbon" style={S.curve} />
						<img src="/2027/ribbons/curve-light.webp" alt="" className="rs-light rs-top-ribbon rs-loop rs-light-down" style={S.curveLight} />
					</div>
					<div className="rs-top-inner">
						<div className="rs-top-text rs-top-text-right">
							<nav aria-label="Breadcrumb" style={{ fontSize: '16px', color: '#DDE3E8' }}>
								<Link href={to('/industries')} style={S.breadcrumbLink}>
									Industries
								</Link>{' '}
								/{' '}
								<Link href={to('/industries/professional-services')} style={S.breadcrumbLink}>
									Professional services
								</Link>{' '}
								/ <span style={{ color: '#F9F8F4' }}>Tax and accounting</span>
							</nav>
							<h1 style={S.h1}>
								Know which files <em style={S.serifTeal}>are ready.</em>
							</h1>
							<p style={S.lead}>See what’s in, what’s missing and what’s ready to review. Sensitive files stay in your firm’s portal.</p>
							<div style={{ paddingTop: '6px' }}>
								<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
									Talk to our team
								</Link>
							</div>
						</div>
					</div>
					<div className="rs-notes" aria-hidden="true">
						<div className="rs-note rs-note-1" style={{ left: 'min(5%, calc(100% - 318px))', top: '9%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
									<path d="M14 2v5a1 1 0 0 0 1 1h5" />
									<path d="m9 15 2 2 4-4" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>W-2 received</strong>
								<span style={S.noteText}>Checklist updated</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-2" style={{ left: 'min(17%, calc(100% - 318px))', top: '72%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
									<path d="M14 2v5a1 1 0 0 0 1 1h5" />
									<path d="m9 15 2 2 4-4" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Mortgage statement in</strong>
								<span style={S.noteText}>Checklist updated</span>
							</span>
							<span style={S.tickSmall}>
								<Icon size={14} width={3.4} color="#081624">
									<path d="M20 6 9 17l-5-5" />
								</Icon>
							</span>
						</div>
						<div className="rs-note rs-note-3" style={{ left: 'min(5%, calc(100% - 318px))', top: '46%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
									<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
									<path d="M12 17h.01" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>1099 still missing</strong>
								<span style={S.noteText}>Reminder sent</span>
							</span>
							<span style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2.5px solid #8FA0AF', boxSizing: 'border-box' }} />
						</div>
						<div className="rs-note rs-note-4" style={{ left: 'min(17%, calc(100% - 318px))', top: '72%' }}>
							<span style={S.noteIcon}>
								<Icon size={21} width={2.2} color="#65DADD">
									<circle cx="12" cy="12" r="10" />
									<path d="m16 9-5.5 5.5L8 12" />
								</Icon>
							</span>
							<span style={S.shrink}>
								<strong style={S.noteTitle}>Client file complete</strong>
								<span style={S.noteText}>Ready for review</span>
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
						<h2 style={S.h2}>Where tax firms get stuck</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
										<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
										<path d="M12 17h.01" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>One missing form</h3>
								<p style={S.tintText}>The return can’t start, and someone has to remember to ask for it.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M16 2v3" />
										<path d="m2 2 20 20" />
										<path d="M21 9h-5.5" />
										<path d="M3 9h6" />
										<path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
										<path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Marketing stops in January</h3>
								<p style={S.tintText}>The website, the blog and new inquiries all wait until the season ends.</p>
							</div>
							<div className="rs-lift" style={S.tintCard}>
								<span style={S.tintIcon}>
									<Icon size={30} color="#65DADD">
										<path d="M12 17V7" />
										<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
										<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
									</Icon>
								</span>
								<h3 style={S.tintTitle}>Billing gets chased by hand</h3>
								<p style={S.tintText}>Invoices go out, then someone checks who paid.</p>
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
							<h2 style={S.h2SmallLight}>A client uploads one of three missing documents.</h2>
							<div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
								<button type="button" data-lines="0 1" aria-pressed="true" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>1</span>
									<span>
										<strong style={S.exampleTitle}>Update the checklist</strong>
										<span style={S.exampleText}>We set up intake so staff can mark the item received while the document stays in your firm’s portal.</span>
									</span>
								</button>
								<button type="button" data-lines="2 3" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>2</span>
									<span>
										<strong style={S.exampleTitle}>Narrow the reminder</strong>
										<span style={S.exampleText}>We configure reminders to list only outstanding items and send clients back to the portal.</span>
									</span>
								</button>
								<button type="button" data-lines="0 1 2" aria-pressed="false" className="rs-step" style={S.exampleStep}>
									<span style={S.exampleNumber}>3</span>
									<span>
										<strong style={S.exampleTitle}>Prepare the review queue</strong>
										<span style={S.exampleText}>We set up a morning check that flags unanswered questions and shows which files are complete.</span>
									</span>
								</button>
							</div>
						</div>
						<div>
							<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '30px', boxShadow: '0 30px 70px rgba(0,0,0,.4)' }}>
								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 16px' }}>
									<span style={{ fontSize: '25px', fontWeight: 600, letterSpacing: '-0.02em' }}>Client file</span>
									<span style={{ background: '#EDF1F4', color: '#2B4D73', fontSize: '15px', fontWeight: 700, padding: '5px 11px', borderRadius: '20px' }}>Example</span>
								</div>
								<div style={S.stack6}>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>W-2</span>
										<span style={S.statusValue}>received</span>
									</div>
									<div className="rs-line rs-lit" style={S.statusRow}>
										<span style={S.statusName}>Mortgage statement</span>
										<span style={S.statusValue}>received</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Brokerage 1099</span>
										<span style={S.statusValue}>still needed</span>
									</div>
									<div className="rs-line" style={S.statusRow}>
										<span style={S.statusName}>Next reminder</span>
										<span style={S.statusValue}>brokerage 1099 only</span>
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
									<p style={S.text17}>A website with a page for each service. Blog posts on what your clients search for. A monthly look at your numbers.</p>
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
									<p style={S.text17}>Intake and document checklists. Engagement letters, invoices and reminders in the right order. Daily and weekly reports.</p>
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
								<p style={{ margin: '0', fontSize: 'clamp(72px, 9.5vw, 136px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>85%</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>less in unpaid invoices at a tax strategy firm</p>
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
									Do you prepare returns or give tax advice?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. We set up the systems around the work. Your firm makes every tax decision.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Where do client documents go?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>They stay in your firm’s approved portal.</p>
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
									Who checks the tax content on our blog?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>You do. We write the draft, and nothing goes live until your firm approves it.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do we have to change our tax software?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Not by default. We start with what you have and connect it where we can.</p>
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
							<PostCard href={to('/blog/tax-firm-operations-busy-season-systems')} title={'Tax Firm Operations: Stop Running Busy Season on Memory'} image="/2027/blog/tax-firm-operations-busy-season-systems.jpg" />
							<PostCard href={to('/blog/monthly-numbers-tax-practice-growth')} title={'The few monthly numbers a tax firm owner should see, and the ones to ignore'} image="/2027/blog/monthly-numbers-tax-practice-growth.jpg" />
							<PostCard href={to('/blog/tax-preparer-website-homepage-five-seconds')} title={'What a tax firm’s homepage has to say in the first five seconds'} image="/2027/blog/tax-preparer-website-homepage-five-seconds.jpg" />
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
