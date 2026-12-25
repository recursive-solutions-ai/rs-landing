import type { Metadata } from 'next'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/mantle-tax', locale, {
		title: 'Mantle Tax Solutions: built to be found by AI',
		description: 'A website rebuild that made Mantle Tax Solutions™ machine-readable: AI visibility audit score from 32 to 64 and structured data on 31 of 31 pages.',
		type: 'article',
	})
}

export default async function MantleTaxPage({ params }: Props) {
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
									A trusted advisor. <em style={S.serifTeal}>Now AI knows her name.</em>
								</h1>
								<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '520px' }}>
									Mantle’s old website never said what the firm does, where it works, or that its founder is an Enrolled Agent. We rebuilt the site so every page tells people exactly who Mantle is.
								</p>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', borderTop: '1px solid #2C4157', paddingTop: '22px' }}>
									<div>
										<p style={S.caption}>Customer</p>
										<p style={S.rowValue}>Mantle Tax Solutions™</p>
									</div>
									<div>
										<p style={S.caption}>Location</p>
										<p style={S.rowValue}>Columbus &amp; Central Ohio</p>
									</div>
									<div>
										<p style={S.caption}>Business</p>
										<p style={S.rowValue}>Tax strategy &amp; advisory</p>
									</div>
									<div>
										<p style={S.caption}>Scope</p>
										<p style={S.rowValue}>Website&nbsp;· AI visibility&nbsp;· Content migration</p>
									</div>
								</div>
								<a href="https://www.mantletax.com" style={{ alignSelf: 'flex-start', color: '#65DADD', fontSize: '18px', fontWeight: 700, textDecoration: 'none', borderBottom: '2px solid #65DADD', paddingBottom: '4px' }}>
									Visit mantletax.com
								</a>
							</div>
							<div style={S.topSide}>
								<div style={{ position: 'relative', paddingBottom: '66px' }}>
									<img
										src="/2027/clients/mantle-hava-laudon.jpg"
										alt="Hava Laudon, founder of Mantle Tax Solutions, smiling with her arms crossed."
										style={{ display: 'block', width: '76%', marginLeft: '24%', aspectRatio: '1 / 1.1', objectFit: 'cover', objectPosition: '50% 8%', borderRadius: '8px' }}
									/>
									<div style={{ position: 'absolute', left: '-10px', bottom: '0', width: '60%' }}>
										<div style={S.panel}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/mantle.jpg" alt="The new Mantle Tax Solutions homepage." style={S.screenshot} />
										</div>
									</div>
									<p style={{ position: 'absolute', right: '0', bottom: '6px', width: '38%', margin: '0', fontSize: '16px', lineHeight: 1.4, color: '#DDE3E8' }}>Hava Laudon, founder</p>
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
								<div style={{ height: '132px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
									<svg aria-hidden="true" viewBox="0 0 200 116" style={{ height: '124px', width: 'auto', overflow: 'visible' }}>
										<path d="M20 104 A80 80 0 0 1 180 104" fill="none" stroke="#2E4C6B" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M20 104 A80 80 0 0 1 180 104" fill="none" stroke="#65DADD" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="64 200" />
										<path d="M20 104 A80 80 0 0 1 180 104" fill="none" stroke="#6F8DAC" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="32 200" />
									</svg>
								</div>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									32 → 64
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>AI visibility audit score</p>
								<p style={S.text17Loose}>Same 100-point checklist, before and after launch</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ height: '132px', display: 'grid', gridTemplateColumns: 'repeat(11, minmax(0, 1fr))', gap: '6px', alignContent: 'end' }}>
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
								</div>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									31 of 31
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>Pages AI can read as a firm</p>
								<p style={S.text17Loose}>Structured data naming the firm, founder, and service area. Was 0.</p>
							</div>
						</div>
						<div className="rs-lift" style={S.resultCard}>
							<div style={S.resultTop}>
								<div style={{ height: '132px', display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: '6px', alignContent: 'end' }}>
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
									<span style={S.dot} />
								</div>
								<p className="rs-number" style={{ margin: '0', fontSize: 'clamp(50px, 5vw, 68px)', lineHeight: 1, letterSpacing: '-0.055em', fontWeight: 600, whiteSpace: 'nowrap' }}>
									0 → 20
								</p>
							</div>
							<div style={S.resultBody}>
								<p style={S.resultTitle}>Answers marked up for AI</p>
								<p style={S.text17Loose}>Question-and-answer pairs across service pages and articles</p>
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
							<h2 style={S.h2Light}>The expertise was real. To AI, it was invisible.</h2>
							<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.55, color: '#C6D0DA' }}>
								Mantle Tax Solutions is a Central Ohio tax strategy firm led by Enrolled Agent Hava Laudon. More and more of her future clients start by asking ChatGPT, Perplexity, or Google’s AI Overviews who to call.
							</p>
							<p style={{ margin: '0', fontSize: '18px', lineHeight: 1.55, color: '#C6D0DA' }}>
								The old WordPress site gave those engines almost nothing to work with: no service pages, no About page, no FAQ, no structured data, and articles signed “admin.”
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
										<path d="M12 8V4H8" />
										<rect width="16" height="12" x="4" y="8" rx="2" />
										<path d="M2 14h2" />
										<path d="M20 14h2" />
										<path d="M15 13v2" />
										<path d="M9 13v2" />
									</Icon>
									Who is this firm, and who runs it?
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
										<path d="M12 8V4H8" />
										<rect width="16" height="12" x="4" y="8" rx="2" />
										<path d="M2 14h2" />
										<path d="M20 14h2" />
										<path d="M15 13v2" />
										<path d="M9 13v2" />
									</Icon>
									What is she credentialed to do, and where does she work?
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
										<path d="M12 8V4H8" />
										<rect width="16" height="12" x="4" y="8" rx="2" />
										<path d="M2 14h2" />
										<path d="M20 14h2" />
										<path d="M15 13v2" />
										<path d="M9 13v2" />
									</Icon>
									What does each service actually answer for a client?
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
						<h2 style={S.h2}>From a brochure to the source of truth.</h2>
						<div style={S.twoColumns}>
							<div style={S.stack22}>
								<div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>The firm describes itself</h3>
										<p style={S.text17}>Every page now carries a machine-readable record of the firm and a link to Hava’s own record with six professional credentials, Enrolled Agent first.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Every service answers real questions</h3>
										<p style={S.text17}>New pages for each service, each opening with who it is for and answering what clients actually ask.</p>
									</div>
									<div style={S.listRow}>
										<h3 style={S.listTitle}>Every article has a credentialed author</h3>
										<p style={S.text17}>All 18 articles were migrated with Hava’s byline and their original publish dates.</p>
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
									<img src="/2027/clients/mantle-blueprint.jpg" alt="The page for the Mantle Blueprint service." style={S.screenshot} loading="lazy" decoding="async" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What AI reads now */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>Written for people. Labeled for machines.</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '24px' }}>
							<div style={{ background: '#081624', color: '#F9F8F4', borderRadius: '8px', padding: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<Icon size={34} color="#65DADD">
									<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
									<path d="m9 12 2 2 4-4" />
								</Icon>
								<h3 style={{ margin: '8px 0 0', fontSize: '44px', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 600 }}>16 of 16</h3>
								<p style={S.text17Light}>AI crawlers allowed in</p>
							</div>
							<div style={{ background: '#081624', color: '#F9F8F4', borderRadius: '8px', padding: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<Icon size={34} color="#65DADD">
									<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
									<path d="m16 9-5.5 5.5L8 12" />
								</Icon>
								<h3 style={{ margin: '8px 0 0', fontSize: '23px', lineHeight: 1.22, letterSpacing: '-0.02em', fontWeight: 600 }}>Name the firm and its founder</h3>
								<p style={S.text17Light}>One record for the business, linked to one record for Hava and her credentials.</p>
							</div>
							<div style={{ background: '#081624', color: '#F9F8F4', borderRadius: '8px', padding: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<Icon size={34} color="#65DADD">
									<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
									<path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
									<path d="M12 17h.01" />
								</Icon>
								<h3 style={{ margin: '8px 0 0', fontSize: '23px', lineHeight: 1.22, letterSpacing: '-0.02em', fontWeight: 600 }}>Answer the questions clients ask</h3>
								<p style={S.text17Light}>Twenty question-and-answer pairs across three service pages and four articles.</p>
							</div>
							<div style={{ background: '#081624', color: '#F9F8F4', borderRadius: '8px', padding: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
								<Icon size={34} color="#65DADD">
									<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
									<circle cx="12" cy="8" r="6" />
								</Icon>
								<h3 style={{ margin: '8px 0 0', fontSize: '23px', lineHeight: 1.22, letterSpacing: '-0.02em', fontWeight: 600 }}>Define the signature offers</h3>
								<p style={S.text17Light}>Each offer has a definition on the firm’s own domain.</p>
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
							<h2 style={S.h2}>Everything a website can fix, fixed.</h2>
							<p style={S.text18}>We ran the same audit before and after launch: September 6 and September 23, 2026.</p>
							<p style={S.text18}>Authority is earned through reviews and listings, not the website. It hasn’t moved yet, and we scored it that way on purpose.</p>
						</div>
						<div
							tabIndex={0}
							role="region"
							aria-label="AI visibility audit, scores out of 100"
							className="rs-table"
							style={{ background: '#FFFFFF', borderRadius: '8px', padding: '30px 32px 18px', boxShadow: '0 12px 32px rgba(8,22,36,.10)', overflowX: 'auto' }}
						>
							<table style={{ width: '100%', borderCollapse: 'collapse' }}>
								<caption style={{ textAlign: 'left', fontSize: '17px', color: '#46566A', paddingBottom: '20px' }}>AI visibility audit, scores out of 100</caption>
								<thead>
									<tr>
										<th scope="col" style={S.tableHead}>
											Category
										</th>
										<th scope="col" style={S.tableHead}>
											Before
										</th>
										<th scope="col" style={S.tableHead}>
											After
										</th>
										<td className="rs-desktop-only" />
									</tr>
								</thead>
								<tbody>
									<tr>
										<th scope="row" style={S.tableName}>
											Overall
										</th>
										<td style={S.tableBefore}>32</td>
										<td style={S.tableAfter}>64</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '64%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '32%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											AI search readiness
										</th>
										<td style={S.tableBefore}>30</td>
										<td style={S.tableAfter}>80</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '80%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '30%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											On-page content
										</th>
										<td style={S.tableBefore}>22</td>
										<td style={S.tableAfter}>82</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '82%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '22%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Technical foundation
										</th>
										<td style={S.tableBefore}>45</td>
										<td style={S.tableAfter}>85</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '85%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '45%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Business details and local
										</th>
										<td style={S.tableBefore}>18</td>
										<td style={S.tableAfter}>55</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '55%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '18%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Speed on phones
										</th>
										<td style={S.tableBefore}>60</td>
										<td style={S.tableAfter}>69</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '69%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '60%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
									<tr>
										<th scope="row" style={S.tableName}>
											Authority
										</th>
										<td style={S.tableBefore}>15</td>
										<td style={S.tableAfter}>15</td>
										<td className="rs-desktop-only" style={{ padding: '15px 0', width: '34%', borderTop: '1px solid #DCE3E9' }}>
											<div style={{ position: 'relative', height: '14px', borderRadius: '3px', background: '#EDF1F4' }}>
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '15%', borderRadius: '3px', background: '#65DADD' }} />
												<span style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '15%', borderRadius: '3px', background: '#2B4D73' }} />
											</div>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
