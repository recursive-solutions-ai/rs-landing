import type { Metadata } from 'next'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/livecase', locale, {
		title: 'LiveCase: a blog found by Google and AI assistants',
		description: 'LiveCase moved its blog onto Growth Engine. Google blog clicks per day rose from 5.0 to 11.4 (2.3×) and visits from AI assistants from 8 to 43.',
		type: 'article',
	})
}

export default async function LiveCasePage({ params }: Props) {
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
									A blog that gets found, <em style={S.serifTeal}>in four languages.</em>
								</h1>
								<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '520px' }}>
									LiveCase moved its blog onto our Growth Engine. Posts are written, translated, indexed, monitored and improved on a loop, and visits from search have nearly tripled.
								</p>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', borderTop: '1px solid #2C4157', paddingTop: '22px' }}>
									<div>
										<p style={S.caption}>Customer</p>
										<p style={S.rowValue}>LiveCase</p>
									</div>
									<div>
										<p style={S.caption}>Business</p>
										<p style={S.rowValue}>AI business simulations for educators</p>
									</div>
									<div>
										<p style={S.caption}>Languages</p>
										<p style={S.rowValue}>English, Spanish, French, Portuguese</p>
									</div>
									<div>
										<p style={S.caption}>Scope</p>
										<p style={S.rowValue}>Blog content&nbsp;· Translations&nbsp;· Indexing&nbsp;· Monitoring</p>
									</div>
								</div>
								<a href="https://www.livecase.com" style={{ alignSelf: 'flex-start', color: '#65DADD', fontSize: '18px', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #65DADD', paddingBottom: '4px' }}>
									Visit livecase.com
								</a>
							</div>
							<div style={S.topSide}>
								<div style={S.panel}>
									<div style={S.browserBar}>
										<span style={S.browserDot} />
										<span style={S.browserDot} />
										<span style={S.browserDotTeal} />
									</div>
									<img src="/2027/clients/livecase.jpg" alt="The LiveCase homepage." style={S.screenshot} />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Three numbers */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.threeColumns}>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>279</span>
										<div style={{ height: '26px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
										<span style={S.rowLabel}>Before</span>
									</div>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>801</span>
										<div style={{ height: '76px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
										<span style={S.rowLabel}>After</span>
									</div>
								</div>
								<p className="rs-number" style={S.bigNumber}>
									2.9×
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>visits from search</p>
								<p style={S.text17Loose}>279 → 801, comparing the 90 days before and after August 7, 2026.</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>8</span>
										<div style={{ height: '14px', background: '#6F8DAC', borderRadius: '4px 4px 0 0' }} />
										<span style={S.rowLabel}>Before</span>
									</div>
									<div style={S.barColumn}>
										<span style={{ fontWeight: 700, fontSize: '18px' }}>43</span>
										<div style={{ height: '76px', background: '#65DADD', borderRadius: '4px 4px 0 0', boxShadow: '0 0 34px rgba(101,218,221,.38)' }} />
										<span style={S.rowLabel}>After</span>
									</div>
								</div>
								<p className="rs-number" style={S.bigNumber}>
									5×
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>visits from AI assistants</p>
								<p style={S.text17Loose}>8 → 43 over the same two windows.</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ height: '132px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
									<svg aria-hidden="true" viewBox="0 0 200 116" style={{ height: '124px', width: 'auto', overflow: 'visible' }}>
										<path d="M20 104 A80 80 0 0 1 180 104" fill="none" stroke="#2E4C6B" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M20 104 A80 80 0 0 1 180 104" fill="none" stroke="#65DADD" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="38 200" />
									</svg>
								</div>
								<p className="rs-number" style={S.bigNumber}>
									38%
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>of AI answers mention LiveCase</p>
								<p style={S.text17Loose}>74 of the 195 answers we checked.</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* We use it ourselves, and what the client says */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div className="rs-story">
						<p style={{ margin: '0', fontSize: 'clamp(30px, 3.7vw, 50px)', lineHeight: 1.13, letterSpacing: '-0.04em', fontWeight: 600, color: '#081624' }}>
							Denis leads our technology and co‑founded LiveCase. Its blog runs on{' '}
							<em style={{ fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400, color: '#0A5C64' }}>the same tools we set up for clients.</em>
						</p>
						<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '44px 44px 40px', boxShadow: '0 18px 44px rgba(8,22,36,.12)', position: 'relative', overflow: 'hidden' }}>
							<span aria-hidden="true" style={{ position: 'absolute', left: '0', top: '0', right: '0', height: '6px', background: 'linear-gradient(90deg, #2E6BD6, #65DADD 62%, #2FD3B0)' }} />
							<figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '28px' }}>
								<blockquote style={{ margin: '0', fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(28px, 4.4vw, 30px)', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
									<p style={{ margin: '0', paddingLeft: '0.5em', textIndent: '-0.5em' }}>
										<span style={{ color: '#0A5C64' }}>“</span>The work is incredible. Everything is optimized, monitored, improved. Content generation is spot on for our business, and the numbers speak for themselves.
										<span style={{ color: '#0A5C64' }}>”</span>
									</p>
								</blockquote>
								<figcaption style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '18px', lineHeight: 1.4 }}>
									<span aria-hidden="true" style={{ width: '48px', height: '4px', borderRadius: '2px', flex: 'none', background: 'linear-gradient(90deg, #2E6BD6, #12A3A8)' }} />
									<span>
										<strong>Antoine Duvauchelle</strong>
										<br />
										Co-founder and CEO, LiveCase
									</span>
								</figcaption>
							</figure>
						</div>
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
							<h2 style={S.h2Light}>A product educators love. A blog that had to earn its place.</h2>
							<p style={S.text20Light}>
								LiveCase turns case studies into AI-powered business simulations for higher-education and MBA educators. Its audience researches everything: how to deter cheating with AI, which platforms to compare, what tools belong in a
								classroom.
							</p>
							<p style={S.text20Light}>A blog that answers those questions, in the right language, is one of the most direct ways to reach them.</p>
						</div>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/livecase-blog.jpg" alt="Recent posts on the LiveCase blog." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* The loop */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '14px 48px' }}>
							<div style={{ maxWidth: '640px' }}>
								<h2 style={S.h2}>One loop that keeps the blog moving.</h2>
							</div>
							<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.45, color: '#46566A', maxWidth: '330px' }}>
								<strong style={{ color: '#1D5BBF', fontSize: '64px', letterSpacing: '-0.045em', lineHeight: 1, display: 'block' }}>749</strong>posts published across four languages so far.
							</p>
						</div>
						<ol style={{ margin: '0', padding: '0', listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: '14px' }}>
							<li style={{ background: '#FFFFFF', borderRadius: '8px', padding: '26px 24px 28px', boxShadow: '0 10px 28px rgba(8,22,36,.09)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={23} width={2.2} color="#65DADD">
										<path d="M13 21h8" />
										<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
									</Icon>
								</span>
								<h3 style={{ margin: '8px 0 0', fontSize: '22px', letterSpacing: '-0.02em', fontWeight: 600 }}>Generate</h3>
								<p style={S.text17Loose}>Posts written for LiveCase’s subject and readers.</p>
							</li>
							<li style={{ background: '#FFFFFF', borderRadius: '8px', padding: '26px 24px 28px', boxShadow: '0 10px 28px rgba(8,22,36,.09)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={23} width={2.2} color="#65DADD">
										<path d="m5 8 6 6" />
										<path d="m4 14 6-6 2-3" />
										<path d="M2 5h12" />
										<path d="M7 2h1" />
										<path d="m22 22-5-10-5 10" />
										<path d="M14 18h6" />
									</Icon>
								</span>
								<h3 style={{ margin: '8px 0 0', fontSize: '22px', letterSpacing: '-0.02em', fontWeight: 600 }}>Translate</h3>
								<p style={S.text17Loose}>Every post goes into Spanish, French and Portuguese.</p>
							</li>
							<li style={{ background: '#FFFFFF', borderRadius: '8px', padding: '26px 24px 28px', boxShadow: '0 10px 28px rgba(8,22,36,.09)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={23} width={2.2} color="#65DADD">
										<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
										<path d="M14 2v5a1 1 0 0 0 1 1h5" />
										<path d="m9 15 2 2 4-4" />
									</Icon>
								</span>
								<h3 style={{ margin: '8px 0 0', fontSize: '22px', letterSpacing: '-0.02em', fontWeight: 600 }}>Index</h3>
								<p style={S.text17Loose}>New pages are submitted so Google knows they exist.</p>
							</li>
							<li style={{ background: '#FFFFFF', borderRadius: '8px', padding: '26px 24px 28px', boxShadow: '0 10px 28px rgba(8,22,36,.09)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={23} width={2.2} color="#65DADD">
										<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
									</Icon>
								</span>
								<h3 style={{ margin: '8px 0 0', fontSize: '22px', letterSpacing: '-0.02em', fontWeight: 600 }}>Monitor</h3>
								<p style={S.text17Loose}>A page that stalls or breaks gets noticed.</p>
							</li>
							<li style={{ background: '#FFFFFF', borderRadius: '8px', padding: '26px 24px 28px', boxShadow: '0 10px 28px rgba(8,22,36,.09)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<span style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={23} width={2.2} color="#65DADD">
										<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
										<path d="M21 3v5h-5" />
										<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
										<path d="M8 16H3v5" />
									</Icon>
								</span>
								<h3 style={{ margin: '8px 0 0', fontSize: '22px', letterSpacing: '-0.02em', fontWeight: 600 }}>Improve</h3>
								<p style={S.text17Loose}>What the numbers show shapes what gets written next.</p>
							</li>
						</ol>
					</div>
				</div>
			</section>
			{/* Results */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div className="rs-questions">
						<div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
							<h2 style={S.h2}>More of the right people finding the blog.</h2>
							<p style={S.text18}>The 90 days before August 7, 2026, compared with the 90 days after.</p>
						</div>
						<div
							tabIndex={0}
							role="region"
							aria-label="Before and after the move"
							className="rs-table"
							style={{ background: '#FFFFFF', borderRadius: '8px', padding: '30px 32px 18px', boxShadow: '0 12px 32px rgba(8,22,36,.10)', overflowX: 'auto' }}
						>
							<table style={{ width: '100%', borderCollapse: 'collapse' }}>
								<caption style={{ textAlign: 'left', fontSize: '17px', color: '#46566A', paddingBottom: '20px' }}>Before and after the move</caption>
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
										<th scope="col" style={S.tableHead}>
											Change
										</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th scope="row" style={S.tableName}>
											Visits from search
										</th>
										<td style={S.tableBefore}>279</td>
										<td style={S.tableAfter}>801</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>+187%</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Blog clicks from Google, per day
										</th>
										<td style={S.tableBefore}>5.0</td>
										<td style={S.tableAfter}>11.4</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>2.3×</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Google clicks to the whole site, per day
										</th>
										<td style={S.tableBefore}>13.1</td>
										<td style={S.tableAfter}>21.8</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>+67%</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Blog share of the site’s Google clicks
										</th>
										<td style={S.tableBefore}>38%</td>
										<td style={S.tableAfter}>52%</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>+14 points</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Pages Google has indexed
										</th>
										<td style={S.tableBefore}>78</td>
										<td style={S.tableAfter}>127</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>+63%</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Visits from AI assistants
										</th>
										<td style={S.tableBefore}>8</td>
										<td style={S.tableAfter}>43</td>
										<td style={{ padding: '15px 0', borderTop: '1px solid #DCE3E9', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>5×</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</section>
			{/* AI assistants */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<div style={{ maxWidth: '760px' }}>
							<h2 style={S.h2}>Which AI assistants mention LiveCase</h2>
						</div>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 205px), 1fr))', gap: '18px' }}>
							<div style={{ background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)', color: '#FFFFFF', borderRadius: '8px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<p style={{ margin: '0', fontSize: '18px', fontWeight: 600, color: '#65DADD' }}>Perplexity</p>
								<p className="rs-number" style={{ margin: '0', fontSize: '60px', lineHeight: 1, letterSpacing: '-0.05em', fontWeight: 600 }}>
									54%
								</p>
								<div style={{ height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,.13)' }}>
									<div style={{ height: '10px', borderRadius: '3px', background: '#65DADD', width: '54%' }} />
								</div>
								<p style={{ margin: '0', fontSize: '17px', color: '#C6D0DA' }}>27 of 50 answers</p>
							</div>
							<div style={{ background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)', color: '#FFFFFF', borderRadius: '8px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<p style={{ margin: '0', fontSize: '18px', fontWeight: 600, color: '#65DADD' }}>ChatGPT</p>
								<p className="rs-number" style={{ margin: '0', fontSize: '60px', lineHeight: 1, letterSpacing: '-0.05em', fontWeight: 600 }}>
									33%
								</p>
								<div style={{ height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,.13)' }}>
									<div style={{ height: '10px', borderRadius: '3px', background: '#65DADD', width: '33%' }} />
								</div>
								<p style={{ margin: '0', fontSize: '17px', color: '#C6D0DA' }}>15 of 45 answers</p>
							</div>
							<div style={{ background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)', color: '#FFFFFF', borderRadius: '8px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<p style={{ margin: '0', fontSize: '18px', fontWeight: 600, color: '#65DADD' }}>Google AI Mode</p>
								<p className="rs-number" style={{ margin: '0', fontSize: '60px', lineHeight: 1, letterSpacing: '-0.05em', fontWeight: 600 }}>
									32%
								</p>
								<div style={{ height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,.13)' }}>
									<div style={{ height: '10px', borderRadius: '3px', background: '#65DADD', width: '32%' }} />
								</div>
								<p style={{ margin: '0', fontSize: '17px', color: '#C6D0DA' }}>16 of 50 answers</p>
							</div>
							<div style={{ background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)', color: '#FFFFFF', borderRadius: '8px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<p style={{ margin: '0', fontSize: '18px', fontWeight: 600, color: '#65DADD' }}>Google AI Overviews</p>
								<p className="rs-number" style={{ margin: '0', fontSize: '60px', lineHeight: 1, letterSpacing: '-0.05em', fontWeight: 600 }}>
									32%
								</p>
								<div style={{ height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,.13)' }}>
									<div style={{ height: '10px', borderRadius: '3px', background: '#65DADD', width: '32%' }} />
								</div>
								<p style={{ margin: '0', fontSize: '17px', color: '#C6D0DA' }}>16 of 50 answers</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
