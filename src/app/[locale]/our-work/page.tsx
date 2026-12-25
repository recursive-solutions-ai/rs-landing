import type { Metadata } from 'next'
import Link from 'next/link'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/our-work', locale, {
		title: 'Client Projects: Websites, Search and Billing',
		description: 'See what we’ve built with our clients: fewer unpaid invoices, more blog clicks from Google and websites that are easier to find.',
	})
}

export default async function OurWorkPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '680px' }}>
					<div className="rs-top-inner">
						<div className="rs-top-grid">
							<div style={S.topText}>
								<h1 style={S.h1}>
									What we’ve built <em style={S.serifTeal}>with our clients.</em>
								</h1>
								<p style={S.lead}>Real projects, and what changed after each one.</p>
							</div>
							<div style={S.topSide}>
								<div style={{ position: 'relative', height: '470px' }} className="rs-desktop-only">
									<div className="rs-lift" style={{ position: 'absolute', left: '38%', top: '0px', width: '62%' }}>
										<div style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,.38)', transform: 'rotate(4deg)' }}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/livecase.jpg" alt="LiveCase homepage." style={S.screenshot} />
										</div>
									</div>
									<div className="rs-lift" style={{ position: 'absolute', left: '-2%', top: '46px', width: '62%' }}>
										<div style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,.38)', transform: 'rotate(-4deg)' }}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/mantle.jpg" alt="Mantle Tax Solutions homepage." style={S.screenshot} />
										</div>
									</div>
									<div className="rs-lift" style={{ position: 'absolute', left: '42%', top: '196px', width: '62%' }}>
										<div style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,.38)', transform: 'rotate(-2deg)' }}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/my-little-paris.jpg" alt="My Little Paris homepage." style={S.screenshot} />
										</div>
									</div>
									<div className="rs-lift" style={{ position: 'absolute', left: '4%', top: '236px', width: '62%' }}>
										<div style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 26px 60px rgba(0,0,0,.38)', transform: 'rotate(3deg)' }}>
											<div style={S.browserBar}>
												<span style={S.browserDot} />
												<span style={S.browserDot} />
												<span style={S.browserDotTeal} />
											</div>
											<img src="/2027/clients/roadmap-tax.jpg" alt="Roadmap Tax homepage." style={S.screenshot} />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Roadmap Tax */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 72px', alignItems: 'center' }}>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/roadmap-tax.jpg" alt="The Roadmap Tax homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
							<p style={{ margin: '0', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>Tax strategy firm&nbsp;· Operate</p>
							<h2 style={{ margin: '4px 0 0', fontSize: '34px', letterSpacing: '-0.035em', fontWeight: 600, lineHeight: 1.1 }}>Roadmap Tax</h2>
							<p className="rs-number" style={{ margin: '26px 0 0', fontSize: 'clamp(76px, 9vw, 124px)', lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 600, color: '#1D5BBF', whiteSpace: 'nowrap' }}>
								85%
							</p>
							<p style={{ margin: '14px 0 0', fontSize: '22px', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-0.015em' }}>less in unpaid invoices, with every client’s information in one&nbsp;place.</p>
							<div style={{ display: 'flex', paddingTop: '16px' }}>
								<Link href={to('/use-cases/roadmap-tax')} style={S.textLink}>
									See the Roadmap project
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* LiveCase */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 72px', alignItems: 'center' }}>
						<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
							<p style={{ margin: '0', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>Education platform&nbsp;· Grow</p>
							<h2 style={{ margin: '4px 0 0', fontSize: '34px', letterSpacing: '-0.035em', fontWeight: 600, lineHeight: 1.1 }}>LiveCase</h2>
							<p className="rs-number" style={{ margin: '26px 0 0', fontSize: 'clamp(76px, 9vw, 124px)', lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 600, color: '#1D5BBF', whiteSpace: 'nowrap' }}>
								2.9×
							</p>
							<p style={{ margin: '14px 0 0', fontSize: '22px', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-0.015em' }}>the visits from search, in the 90 days after moving its blog to&nbsp;us.</p>
							<div style={{ display: 'flex', paddingTop: '16px' }}>
								<Link href={to('/use-cases/livecase')} style={S.textLink}>
									See the LiveCase project
								</Link>
							</div>
						</div>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/livecase.jpg" alt="The LiveCase homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* My Little Paris */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 72px', alignItems: 'center' }}>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/my-little-paris.jpg" alt="The My Little Paris homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
							<p style={{ margin: '0', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>Family café&nbsp;· Launch and Grow</p>
							<h2 style={{ margin: '4px 0 0', fontSize: '34px', letterSpacing: '-0.035em', fontWeight: 600, lineHeight: 1.1 }}>My Little Paris</h2>
							<p className="rs-number" style={{ margin: '26px 0 0', fontSize: 'clamp(76px, 9vw, 124px)', lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 600, color: '#1D5BBF', whiteSpace: 'nowrap' }}>
								2.7×
							</p>
							<p style={{ margin: '14px 0 0', fontSize: '22px', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-0.015em' }}>the Google search appearances, after we rebuilt the&nbsp;website.</p>
							<div style={{ display: 'flex', paddingTop: '16px' }}>
								<Link href={to('/use-cases/my-little-paris')} style={S.textLink}>
									See the café project
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Mantle */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 72px', alignItems: 'center' }}>
						<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
							<p style={{ margin: '0', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>Tax strategy firm&nbsp;· Grow</p>
							<h2 style={{ margin: '4px 0 0', fontSize: '34px', letterSpacing: '-0.035em', fontWeight: 600, lineHeight: 1.1 }}>Mantle Tax Solutions</h2>
							<p className="rs-number" style={{ margin: '26px 0 0', fontSize: 'clamp(76px, 9vw, 124px)', lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 600, color: '#1D5BBF', whiteSpace: 'nowrap' }}>
								32 → 64
							</p>
							<p style={{ margin: '14px 0 0', fontSize: '22px', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-0.015em' }}>on our AI visibility audit, after a rebuild with a page for every&nbsp;service.</p>
							<div style={{ display: 'flex', paddingTop: '16px' }}>
								<Link href={to('/use-cases/mantle-tax')} style={S.textLink}>
									See the Mantle project
								</Link>
							</div>
						</div>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/mantle.jpg" alt="The Mantle Tax Solutions homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Valxcore */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 72px', alignItems: 'center' }}>
						<div>
							<div style={S.panel}>
								<div style={S.browserBar}>
									<span style={S.browserDot} />
									<span style={S.browserDot} />
									<span style={S.browserDotTeal} />
								</div>
								<img src="/2027/clients/valxcore.jpg" alt="The Valxcore homepage." style={S.screenshot} loading="lazy" decoding="async" />
							</div>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
							<p style={{ margin: '0', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>Fractional executives&nbsp;· Launch</p>
							<h2 style={{ margin: '4px 0 0', fontSize: '34px', letterSpacing: '-0.035em', fontWeight: 600, lineHeight: 1.1 }}>Valxcore</h2>
							<p className="rs-number" style={{ margin: '26px 0 0', fontSize: 'clamp(76px, 9vw, 124px)', lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 600, color: '#1D5BBF', whiteSpace: 'nowrap' }}>
								1 week
							</p>
							<p style={{ margin: '14px 0 0', fontSize: '22px', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-0.015em' }}>to build the website, for a firm that had just&nbsp;opened.</p>
							<div style={{ display: 'flex', paddingTop: '16px' }}>
								<Link href={to('/use-cases/valxcore')} style={S.textLink}>
									See the Valxcore project
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* More of our work */}
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>More of our work</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: '28px' }}>
							<div className="rs-lift" style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 14px 36px rgba(8,22,36,.12)', display: 'flex', flexDirection: 'column' }}>
								<img
									src="/2027/clients/hcci.jpg"
									alt="The HCCI homepage."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 8.4', objectFit: 'cover', objectPosition: '50% 0', borderBottom: '1px solid #DCE3E9' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={{ padding: '26px 30px 30px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}>
									<p style={{ margin: '0', fontSize: '16px', fontWeight: 700, color: '#0A5C64' }}>Forensic construction experts&nbsp;· Launch and Operate</p>
									<h3 style={{ margin: '0', fontSize: '28px', letterSpacing: '-0.03em', fontWeight: 600, lineHeight: 1.15 }}>HCCI Group</h3>
									<p style={S.text18}>A new website, plus a private portal that keeps case documents organized, indexed and linked.</p>
									<div style={S.cardFoot}>
										<a href="https://www.hccigroup.com" style={{ color: '#081624', fontWeight: 700, fontSize: '16px', textDecoration: 'none', borderBottom: '1.5px solid #081624', padding: '8px 0 4px' }}>
											Visit hccigroup.com<span className="rs-sr-only"> (opens in a new tab)</span>
										</a>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 14px 36px rgba(8,22,36,.12)', display: 'flex', flexDirection: 'column' }}>
								<img
									src="/2027/clients/cbas.jpg"
									alt="The Corcoran Business Advisory Services homepage."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 8.4', objectFit: 'cover', objectPosition: '50% 0', borderBottom: '1px solid #DCE3E9' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={{ padding: '26px 30px 30px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}>
									<p style={{ margin: '0', fontSize: '16px', fontWeight: 700, color: '#0A5C64' }}>Tax planning for veterinarians&nbsp;· Launch and Grow</p>
									<h3 style={{ margin: '0', fontSize: '28px', letterSpacing: '-0.03em', fontWeight: 600, lineHeight: 1.15 }}>Corcoran Business Advisory Services</h3>
									<p style={S.text18}>A new website and blog. One in three AI answers we checked in December 2026 named the firm.</p>
									<div style={S.cardFoot}>
										<a href="https://www.cbas-cpa.com" style={{ color: '#081624', fontWeight: 700, fontSize: '16px', textDecoration: 'none', borderBottom: '1.5px solid #081624', padding: '8px 0 4px' }}>
											Visit cbas-cpa.com<span className="rs-sr-only"> (opens in a new tab)</span>
										</a>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 14px 36px rgba(8,22,36,.12)', display: 'flex', flexDirection: 'column' }}>
								<img
									src="/2027/clients/vanode.jpg"
									alt="The Vanode Company homepage."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 8.4', objectFit: 'cover', objectPosition: '50% 0', borderBottom: '1px solid #DCE3E9' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={{ padding: '26px 30px 30px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}>
									<p style={{ margin: '0', fontSize: '16px', fontWeight: 700, color: '#0A5C64' }}>Magnesium anode manufacturer&nbsp;· Launch</p>
									<h3 style={{ margin: '0', fontSize: '28px', letterSpacing: '-0.03em', fontWeight: 600, lineHeight: 1.15 }}>The Vanode Company</h3>
									<p style={S.text18}>A new website where buyers can find the right rod size and ask for a quote.</p>
									<div style={S.cardFoot}>
										<a href="https://www.vanodeco.com" style={{ color: '#081624', fontWeight: 700, fontSize: '16px', textDecoration: 'none', borderBottom: '1.5px solid #081624', padding: '8px 0 4px' }}>
											Visit vanodeco.com<span className="rs-sr-only"> (opens in a new tab)</span>
										</a>
									</div>
								</div>
							</div>
							<div className="rs-lift" style={{ background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 14px 36px rgba(8,22,36,.12)', display: 'flex', flexDirection: 'column' }}>
								<img
									src="/2027/clients/roadmap-advisors.jpg"
									alt="The Roadmap Advisors homepage."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 8.4', objectFit: 'cover', objectPosition: '50% 0', borderBottom: '1px solid #DCE3E9' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={{ padding: '26px 30px 30px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}>
									<p style={{ margin: '0', fontSize: '16px', fontWeight: 700, color: '#0A5C64' }}>Wealth management firm&nbsp;· Launch</p>
									<h3 style={{ margin: '0', fontSize: '28px', letterSpacing: '-0.03em', fontWeight: 600, lineHeight: 1.15 }}>Roadmap Advisors</h3>
									<p style={S.text18}>A new website that shows who the firm helps, how it works and where to start.</p>
									<div style={S.cardFoot}>
										<a href="https://www.myroadmapadvisor.com" style={{ color: '#081624', fontWeight: 700, fontSize: '16px', textDecoration: 'none', borderBottom: '1.5px solid #081624', padding: '8px 0 4px' }}>
											Visit myroadmapadvisor.com<span className="rs-sr-only"> (opens in a new tab)</span>
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
