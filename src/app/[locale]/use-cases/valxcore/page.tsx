import type { Metadata } from 'next'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/valxcore', locale, {
		title: 'Valxcore: a new firm’s website, built in one week',
		description: 'A new fractional executive firm got a homepage, and a page for each area it covers, written, designed and built in one week.',
		type: 'article',
	})
}

export default async function ValxcorePage({ params }: Props) {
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
									Years of experience. <em style={S.serifTeal}>A&nbsp;new&nbsp;business.</em>
								</h1>
								<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '520px' }}>
									Valxcore puts experienced executives to work on sales, operations and hiring problems, for as long as a company needs one. We helped them explain it and get it online.
								</p>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', borderTop: '1px solid #2C4157', paddingTop: '22px' }}>
									<div>
										<p style={S.caption}>Customer</p>
										<p style={S.rowValue}>Valxcore Group</p>
									</div>
									<div>
										<p style={S.caption}>Location</p>
										<p style={S.rowValue}>Pacific Northwest, working nationwide</p>
									</div>
									<div>
										<p style={S.caption}>Business</p>
										<p style={S.rowValue}>Fractional executives</p>
									</div>
									<div>
										<p style={S.caption}>Scope</p>
										<p style={S.rowValue}>Messaging&nbsp;· Website&nbsp;· Contact form</p>
									</div>
								</div>
								<a href="https://www.valxcore.com" style={{ alignSelf: 'flex-start', color: '#65DADD', fontSize: '18px', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #65DADD', paddingBottom: '4px' }}>
									Visit valxcore.com
								</a>
							</div>
							<div style={S.topSide}>
								<div style={S.panel}>
									<div style={S.browserBar}>
										<span style={S.browserDot} />
										<span style={S.browserDot} />
										<span style={S.browserDotTeal} />
									</div>
									<img src="/2027/clients/valxcore.jpg" alt="The Valxcore homepage." style={S.screenshot} />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Two numbers */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div className="rs-number-fit">
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '24px' }}>
							<div className="rs-lift" style={S.resultCard}>
								<div style={S.resultTop}>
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
									<p style={S.resultTitle}>to build the website</p>
									<p style={S.text17Loose}>Every page written, designed and built. Client review came after that.</p>
								</div>
							</div>
							<div className="rs-lift" style={S.resultCard}>
								<div style={S.resultTop}>
									<div style={{ height: '132px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '10px' }}>
										<div style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
											<span style={{ fontSize: '16px', color: '#FFFFFF' }}>Operations</span>
											<span style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '6px' }}>
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
											</span>
										</div>
										<div style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
											<span style={{ fontSize: '16px', color: '#FFFFFF' }}>Sales</span>
											<span style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '6px' }}>
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
											</span>
										</div>
										<div style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
											<span style={{ fontSize: '16px', color: '#FFFFFF' }}>Non-Profits</span>
											<span style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '6px' }}>
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
											</span>
										</div>
										<div style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', gap: '14px', alignItems: 'center' }}>
											<span style={{ fontSize: '16px', color: '#FFFFFF' }}>Talent</span>
											<span style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', gap: '6px' }}>
												<span style={S.bar} />
												<span style={S.bar} />
												<span style={S.bar} />
											</span>
										</div>
									</div>
									<p className="rs-number" style={S.bigNumber}>
										20 services
									</p>
								</div>
								<div style={S.resultBody}>
									<p style={S.resultTitle}>explained the same way</p>
									<p style={S.text17Loose}>Each one is laid out as the problem, the fix and the result.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* The starting point */}
			<section style={S.sectionWhiteToNavy}>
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
							<h2 style={S.h2Light}>A strong offer, and no website to show it.</h2>
							<p style={S.text20Light}>Valxcore brings more than 20 years in industrial sales, distribution and manufacturing. But the business itself was brand new.</p>
							<p style={S.text20Light}>New clients usually hear about Valxcore from someone they trust. The site had to answer what they’d ask next.</p>
						</div>
						<div>
							<div style={S.stack14}>
								<div
									style={{
										alignSelf: 'flex-start',
										background: '#FFFFFF',
										color: '#081624',
										borderRadius: '22px',
										padding: '18px 24px',
										fontSize: '21px',
										fontWeight: 600,
										lineHeight: 1.3,
										display: 'flex',
										gap: '14px',
										alignItems: 'center',
										maxWidth: '90%',
									}}
								>
									<Icon size={26} color="#0A5C64">
										<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
										<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
										<path d="M12 17h.01" />
									</Icon>
									What does Valxcore do?
								</div>
								<div
									style={{
										alignSelf: 'flex-end',
										background: '#65DADD',
										color: '#081624',
										borderRadius: '22px',
										padding: '18px 24px',
										fontSize: '21px',
										fontWeight: 600,
										lineHeight: 1.3,
										display: 'flex',
										gap: '14px',
										alignItems: 'center',
										maxWidth: '90%',
									}}
								>
									<Icon size={26} color="#081624">
										<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
										<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
										<path d="M12 17h.01" />
									</Icon>
									Can they help with my problem?
								</div>
								<div
									style={{
										alignSelf: 'flex-start',
										background: '#FFFFFF',
										color: '#081624',
										borderRadius: '22px',
										padding: '18px 24px',
										fontSize: '21px',
										fontWeight: 600,
										lineHeight: 1.3,
										display: 'flex',
										gap: '14px',
										alignItems: 'center',
										maxWidth: '90%',
									}}
								>
									<Icon size={26} color="#0A5C64">
										<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
										<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
										<path d="M12 17h.01" />
									</Icon>
									How do I start?
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What we did */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
						<h2 style={S.h2}>What we did</h2>
						<div style={S.twoColumns}>
							<div style={S.stack22}>
								<div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Made the offer clear</h3>
										<p style={S.text17}>Helped choose the words, starting with “fractional executives” and what each service fixes.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Built the website</h3>
										<p style={S.text17}>A homepage, and a page for each area they cover. Every service is laid out as the problem, the fix and the result.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Connected the first step</h3>
										<p style={S.text17}>Every page leads to one conversation, and the contact form goes straight to the Valxcore team.</p>
									</div>
								</div>
							</div>
							<div>
								<div style={S.panel}>
									<div style={S.browserBar}>
										<span style={S.browserDot} />
										<span style={S.browserDot} />
										<span style={S.browserDotTeal} />
									</div>
									<img src="/2027/clients/valxcore-sales.jpg" alt="The Sales page, laid out as the problem, the fix and the result." style={S.screenshot} loading="lazy" decoding="async" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What’s next */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '18px' }}>
						<h2 style={S.h2}>It’s early.</h2>
						<p style={{ margin: '0', fontSize: '21px', lineHeight: 1.5, color: '#33475B' }}>The site went live in December 2026. We’ll add results here as they come in.</p>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
