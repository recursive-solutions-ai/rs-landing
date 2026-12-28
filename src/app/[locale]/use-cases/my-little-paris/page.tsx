import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/my-little-paris', locale, {
		title: 'My Little Paris: a website built for growth',
		description: 'A website rebuild, content tools and ongoing SEO for My Little Paris: about 2.7× Google search impressions and 14% more search clicks.',
		type: 'article',
	})
}

export default async function MyLittleParisPage({ params }: Props) {
	const { locale } = await params
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '700px' }}>
					<div className="rs-top-inner">
						<div className="rs-top-grid">
							<div style={S.topText}>
								<h1 style={{ margin: '0', fontSize: 'clamp(42px, 5.4vw, 68px)', lineHeight: 1.04, letterSpacing: '-0.045em', fontWeight: 600, color: '#F9F8F4', textWrap: 'balance' }}>
									A local favorite. <em style={S.serifTeal}>More ways to be&nbsp;found.</em>
								</h1>
								<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '520px' }}>
									We rebuilt My Little Paris’s Squarespace website around the needs of local families, connected it to our content and search tools, and put an ongoing search and content strategy to work.
								</p>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', borderTop: '1px solid #2C4157', paddingTop: '22px' }}>
									<div>
										<p style={S.caption}>Customer</p>
										<p style={S.rowValue}>My Little Paris</p>
									</div>
									<div>
										<p style={S.caption}>Location</p>
										<p style={S.rowValue}>San Gabriel, California</p>
									</div>
									<div>
										<p style={S.caption}>Business</p>
										<p style={S.rowValue}>Family café &amp; indoor play</p>
									</div>
									<div>
										<p style={S.caption}>Scope</p>
										<p style={S.rowValue}>Website&nbsp;· SEO &amp; content</p>
									</div>
								</div>
								<a href="https://www.my-little-paris.com" style={{ alignSelf: 'flex-start', color: '#65DADD', fontSize: '18px', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #65DADD', paddingBottom: '4px' }}>
									Visit my-little-paris.com
								</a>
							</div>
							<div style={S.topSide}>
								<div style={{ position: 'relative', paddingBottom: '120px' }}>
									<img
										src="/2027/clients/my-little-paris-family.jpg"
										alt="Two parents talk over lunch while children play behind them."
										style={{ display: 'block', width: '78%', marginLeft: '22%', aspectRatio: '1 / 1.02', objectFit: 'cover', objectPosition: '50% 70%', borderRadius: '8px' }}
									/>
									<div style={{ position: 'absolute', left: '-10px', bottom: '0', width: '58%' }}>
										<div style={S.panel}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/my-little-paris.jpg" alt="The rebuilt My Little Paris homepage." style={S.screenshot} />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Two numbers */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '24px' }}>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>~7,980</span>
										<div style={{ height: '28px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
										<span style={S.rowLabel}>Before</span>
									</div>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>~21,700</span>
										<div style={{ height: '76px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
										<span style={S.rowLabel}>After</span>
									</div>
								</div>
								<p className="rs-number" style={S.bigNumber}>
									2.7×
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>Google search impressions</p>
								<p style={S.text17Loose}>~7,980 → ~21,700 appearances in search</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>518</span>
										<div style={{ height: '66px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
										<span style={S.rowLabel}>Before</span>
									</div>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>592</span>
										<div style={{ height: '76px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
										<span style={S.rowLabel}>After</span>
									</div>
								</div>
								<p className="rs-number" style={S.bigNumber}>
									+14%
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>Google search clicks</p>
								<p style={S.text17Loose}>518 → 592 clicks to the website</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Quote */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={{ maxWidth: '960px', margin: '0 auto' }}>
						<figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '28px' }}>
							<blockquote style={{ margin: '0', fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(28px, 4.4vw, 40px)', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
								<p style={{ margin: '0', paddingLeft: '0.5em', textIndent: '-0.5em' }}>
									<span style={{ color: '#0A5C64' }}>“</span>Amazing working with the Recursive Solutions team. Above and beyond, really. They captured the essence of who we are and made it so much easier for the right families to find us
									online. Such a transformative experience.<span style={{ color: '#0A5C64' }}>”</span>
								</p>
							</blockquote>
							<figcaption style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '18px', lineHeight: 1.4 }}>
								<span aria-hidden="true" style={{ width: '48px', height: '4px', borderRadius: '2px', flex: 'none', background: 'linear-gradient(90deg, #2E6BD6, #12A3A8)' }} />
								<span>
									<strong>My Little Paris</strong>
								</span>
							</figcaption>
						</figure>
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
							<h2 style={S.h2Light}>The experience was there. The website needed to catch up.</h2>
							<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.55, color: '#C6D0DA' }}>
								My Little Paris combines a café, indoor play, and children’s parties. The website had to help families understand those different experiences and find the right next step.
							</p>
							<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.55, color: '#C6D0DA' }}>
								The brief was to move beyond the existing Squarespace site: make the offer clearer, design around conversion, and give the business a foundation for ongoing search visibility.
							</p>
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
									What can my family do here?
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
									What do I need to know before visiting?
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
									How do I reserve a session or plan a party?
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* The rebuild */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
						<h2 style={S.h2}>A clearer path from “looks lovely” to “let’s go.”</h2>
						<div style={S.twoColumns}>
							<div style={S.stack22}>
								<div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Clarify the experience</h3>
										<p style={S.text17}>Rebuilt the site from the ground up, with messaging and information organized around the café, play space, and birthday parties.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Make the next step easy to find</h3>
										<p style={S.text17}>Gave reservations and party inquiries clear calls to action, alongside the information families need to make a decision.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Connect content and SEO</h3>
										<p style={S.text17}>Connected the website to our content tools so content and SEO could be managed beyond the initial launch.</p>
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
									<img src="/2027/clients/my-little-paris-play-space.jpg" alt="The page about the play space on the new My Little Paris website." style={S.screenshot} loading="lazy" decoding="async" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Before and after (click to switch) */}
			<section data-tabs="" style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
						<div style={{ textAlign: 'center' }}>
							<h2 style={S.h2}>Same personality. A clearer first impression.</h2>
						</div>
						<div style={{ display: 'flex', gap: '12px' }}>
							<button type="button" data-tab="before" aria-pressed="false" className="rs-tab" style={{ font: 'inherit', fontSize: '19px', fontWeight: 700, border: '0', padding: '15px 30px', borderRadius: '40px', cursor: 'pointer' }}>
								Before
							</button>
							<button type="button" data-tab="after" aria-pressed="true" className="rs-tab" style={{ font: 'inherit', fontSize: '19px', fontWeight: 700, border: '0', padding: '15px 30px', borderRadius: '40px', cursor: 'pointer' }}>
								After
							</button>
						</div>
						<div style={{ width: '100%', maxWidth: '960px' }}>
							<div data-panel="before" hidden style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img
									src="/2027/clients/my-little-paris-before.jpg"
									alt="The old My Little Paris homepage, with text running across a photo."
									style={{ display: 'block', width: '100%', aspectRatio: '1499 / 725', objectFit: 'cover', objectPosition: '50% 0' }}
									loading="lazy"
									decoding="async"
								/>
							</div>
							<div data-panel="after" style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img
									src="/2027/clients/my-little-paris-after.jpg"
									alt="The new My Little Paris homepage. Kids play freely, parents dine peacefully."
									style={{ display: 'block', width: '100%', aspectRatio: '1499 / 725', objectFit: 'cover', objectPosition: '50% 0' }}
									loading="lazy"
									decoding="async"
								/>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* The search work */}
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
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2Light}>Show up for what families are searching.</h2>
							<p style={{ margin: '0', fontSize: '21px', color: '#DDE3E8' }}>
								<strong style={{ color: '#65DADD', fontSize: '44px', letterSpacing: '-0.04em' }}>~300</strong> keywords monitored for the business
							</p>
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
									<linearGradient id="rs-g4" x1="0" y1="0" x2="1" y2="1">
										<stop offset="0" stopColor="#2E6BD6" />
										<stop offset="0.55" stopColor="#65DADD" />
										<stop offset="1" stopColor="#2FD3B0" />
									</linearGradient>
								</defs>
								<path d="M31 38 C 171 -8 279 -8 419 38 C 559 84 667 84 807 38 C 925 -8 1018 -8 1136 38" stroke="url(#rs-g4)" strokeWidth="7" />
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
									<h3 style={S.stepTitle}>Monitor searches</h3>
									<p style={S.text17Light}>Track keyword opportunities relevant to the business and the families it serves.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>2</span>
									<h3 style={S.stepTitle}>Create targeted content</h3>
									<p style={S.text17Light}>Publish articles around practical needs, from rainy-day activities to first-birthday party planning.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>3</span>
									<h3 style={S.stepTitle}>Review the response</h3>
									<p style={S.text17Light}>Use search performance to see which topics are earning visibility and bringing people to the website.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Results */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div className="rs-questions">
						<div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
							<h2 style={S.h2}>More visibility. A measurable lift in clicks.</h2>
							<p style={S.text18}>Two matching 19-day periods: July 1 to 19, 2026, before launch, and August 19 to September 6, 2026, after.</p>
						</div>
						<div style={S.stack20}>
							<div
								tabIndex={0}
								role="region"
								aria-label="Google Web search, whole website"
								className="rs-table"
								style={{ background: '#FFFFFF', borderRadius: '8px', padding: '30px 32px 18px', boxShadow: '0 12px 32px rgba(8,22,36,.10)', overflowX: 'auto' }}
							>
								<table style={{ width: '100%', borderCollapse: 'collapse' }}>
									<caption style={{ textAlign: 'left', fontSize: '17px', color: '#46566A', paddingBottom: '20px' }}>Google Web search, whole website</caption>
									<thead>
										<tr>
											<th scope="col" style={S.tableHead}>
												Metric
											</th>
											<th scope="col" style={S.tableHead}>
												Before
											</th>
											<th scope="col" style={S.tableHead}>
												After
											</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th scope="row" style={S.tableName}>
												Search clicks
											</th>
											<td style={S.tableBefore}>518</td>
											<td style={S.tableAfter}>592</td>
										</tr>
										<tr>
											<th scope="row" style={S.tableName}>
												Search impressions
											</th>
											<td style={S.tableBefore}>~7,980</td>
											<td style={S.tableAfter}>~21,700</td>
										</tr>
										<tr>
											<th scope="row" style={S.tableName}>
												Average position
											</th>
											<td style={S.tableBefore}>9.5</td>
											<td style={S.tableAfter}>7.5</td>
										</tr>
										<tr>
											<th scope="row" style={S.tableName}>
												Click-through rate
											</th>
											<td style={S.tableBefore}>6.5%</td>
											<td style={S.tableAfter}>2.7%</td>
										</tr>
									</tbody>
								</table>
							</div>
							<p style={S.text17Loose}>
								<strong>The full picture:</strong> the site appeared in search much more often, but clicks grew more slowly, so the click-through rate fell.
							</p>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
