import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/services/grow', locale, {
		title: 'Blog, Social Content and Search for Small Businesses',
		description: 'We handle the blog, social content, keyword research and analytics so people can find you.',
	})
}

export default async function GrowPage({ params }: Props) {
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
									Get found by more of <em style={S.serifTeal}>the right people.</em>
								</h1>
								<p style={S.lead}>We handle the content and the numbers. You approve what goes out.</p>
								<div style={{ paddingTop: '6px' }}>
									<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
										Talk to our team
									</Link>
								</div>
							</div>
							<div style={S.topSide}>
								<div style={{ position: 'relative', padding: '40px 0 20px' }}>
									<div className="rs-lights rs-desktop-only" style={{ position: 'absolute', right: '-128px', top: '-84px', width: '520px', height: '520px' }}>
										<img
											src="/2027/photos/grow-cafe-notes.jpg"
											alt="Two people compare notes at a café."
											style={{ position: 'absolute', left: '60px', top: '60px', width: '400px', height: '400px', borderRadius: '50%', objectFit: 'cover', objectPosition: '45% 50%' }}
											fetchPriority="high"
										/>
										<img src="/2027/ribbons/ring.webp" alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', filter: 'drop-shadow(0 16px 26px rgba(0,0,0,.45))' }} />
										<svg aria-hidden="true" viewBox="0 0 1100 1100" className="rs-light" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }}>
											<defs>
												<filter id="rs-lt2b" filterUnits="userSpaceOnUse" x="-150" y="-150" width="1400" height="1400">
													<feGaussianBlur stdDeviation="22" />
												</filter>
												<mask id="rs-lt2" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="1100">
													<g>
														<g filter="url(#rs-lt2b)">
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.2"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '27', strokeDasharray: '27 300' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.3"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '19', strokeDasharray: '19 300' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.42"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '12', strokeDasharray: '12 300' } as CSSProperties}
															/>
															<path
																d="M550 97 A453 453 0 0 1 550 1003 A453 453 0 0 1 550 97"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.75"
																strokeWidth="250"
																pathLength="100"
																className="rs-light-path"
																style={{ '--o': '6', strokeDasharray: '6 300' } as CSSProperties}
															/>
														</g>
													</g>
												</mask>
											</defs>
											<image href="/2027/ribbons/ring-light.webp" x="0" y="0" width="1100" height="1100" mask="url(#rs-lt2)" />
										</svg>
									</div>
									<div className="rs-search-demo" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '470px', paddingTop: '120px' }}>
										<div style={{ background: '#FFFFFF', color: '#081624', borderRadius: '40px', padding: '17px 24px', display: 'flex', alignItems: 'center', gap: '14px', fontSize: '19px', boxShadow: '0 16px 40px rgba(0,0,0,.35)' }}>
											<Icon size={24} width={2.4} color="#2B4D73">
												<path d="m21 21-4.34-4.34" />
												<circle cx="11" cy="11" r="8" />
											</Icon>
											<span className="rs-typing">family café near me</span>
										</div>
										<div className="rs-result" style={{ background: '#65DADD', color: '#081624', borderRadius: '8px', padding: '20px 22px', boxShadow: '0 0 44px rgba(101,218,221,.38), 0 16px 40px rgba(0,0,0,.35)' }}>
											<strong style={{ fontSize: '21px', display: 'block' }}>Your café</strong>
											<span style={{ fontSize: '17px', color: '#081624' }}>Breakfast, lunch and an indoor play area. Open today until 6.</span>
										</div>
										<div className="rs-result rs-result-2" style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '14px 22px', boxShadow: '0 12px 30px rgba(0,0,0,.28)' }}>
											<strong style={{ fontSize: '18px', display: 'block' }}>Main Street Coffee</strong>
											<span style={{ fontSize: '16px', color: '#46566A' }}>Coffee and pastries. Hours not listed.</span>
										</div>
										<div className="rs-result rs-result-3" style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', padding: '14px 22px', boxShadow: '0 12px 30px rgba(0,0,0,.28)' }}>
											<strong style={{ fontSize: '18px', display: 'block' }}>Corner Café</strong>
											<span style={{ fontSize: '16px', color: '#46566A' }}>Sandwiches. Closed on weekends.</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* This is for you if */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
						<h2 style={S.h2}>This is for you if</h2>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>Your blog stopped when you got busy.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>People find your competitors before they find you.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You can’t tell which marketing is working.</span>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What we can help with */}
			<section style={S.sectionGray}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2}>What we can help with</h2>
							<p style={{ margin: '0', lineHeight: 1.55, color: '#46566A', fontSize: '20px' }}>Start with one piece or hand us all of it. You decide.</p>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
							<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '24px' }}>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/writing-in-notebook.jpg"
										alt="A business owner writes in a notebook beside her laptop."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '30% 30%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Blog</h3>
										<p style={S.text17}>We plan topics around what your customers search for and write the posts.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/phone-by-the-window.jpg"
										alt="A woman uses her phone by a café window."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '80% 50%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Social content</h3>
										<p style={S.text17}>We draft posts in your voice. You approve them before they go out.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/shop-owner-laptop.jpg"
										alt="A shop owner types on a laptop."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '40% 40%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Search</h3>
										<p style={S.text17}>We find the searches that matter to you and track where you show up on Google and in AI answers.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img src="/2027/photos/team-reviewing-charts.jpg" alt="A team reviews printed charts." style={S.photoWide} loading="lazy" decoding="async" />
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Analytics</h3>
										<p style={S.text17}>We connect your numbers and show you what’s working each month.</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* How it works */}
			<section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(#EDF1F4 14px, #081624 14px)', color: '#F9F8F4' }}>
				<div aria-hidden="true" style={S.blueGlow} />
				<svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" style={S.waveShade}>
					<path d="M0 -6 H1440 V22 C 1080 100 420 -30 0 58 Z" fill="#EDF1F4" />
				</svg>
				<div aria-hidden="true" className="rs-lights" style={S.wave}>
					<img src="/2027/ribbons/wave-top.webp" alt="" style={S.waveImage} loading="lazy" decoding="async" />
					<img src="/2027/ribbons/wave-top-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} loading="lazy" decoding="async" />
				</div>
				<div style={S.wrapUnderWave}>
					<div style={S.stack40}>
						<div style={S.stack12}>
							<h2 style={S.h2Light}>How it works</h2>
							<p style={S.text20Light}>We skip any step you don’t need.</p>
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
									<linearGradient id="rs-g2" x1="0" y1="0" x2="1" y2="1">
										<stop offset="0" stopColor="#2E6BD6" />
										<stop offset="0.55" stopColor="#65DADD" />
										<stop offset="1" stopColor="#2FD3B0" />
									</linearGradient>
								</defs>
								<path d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38" stroke="url(#rs-g2)" strokeWidth="7" />
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.28"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '16', strokeDasharray: '15 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
									stroke="#FFFFFF"
									strokeOpacity="0.5"
									strokeWidth="6"
									strokeLinecap="round"
									pathLength="100"
									className="rs-spark"
									style={{ '--o': '10', strokeDasharray: '9 300' } as CSSProperties}
								/>
								<path
									d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38"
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
									<h3 style={S.stepTitle}>See where you stand</h3>
									<p style={S.text17Light}>We check your website, your search results and what AI assistants say about you.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>2</span>
									<h3 style={S.stepTitle}>Pick the topics</h3>
									<p style={S.text17Light}>We choose them from what your customers search for.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>3</span>
									<h3 style={S.stepTitle}>Write and approve</h3>
									<p style={S.text17Light}>We draft, you approve, then it goes live.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>4</span>
									<h3 style={S.stepTitle}>Check the numbers</h3>
									<p style={S.text17Light}>Each month we look at what worked and adjust.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What you get, what we need */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '24px' }}>
						<div style={{ background: '#65DADD', borderRadius: '8px', padding: '40px' }}>
							<h3 style={{ margin: '0 0 22px', fontSize: '32px', letterSpacing: '-0.03em', fontWeight: 600 }}>What you can end up with</h3>
							<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '19px', lineHeight: 1.45 }}>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Blog posts on a steady schedule</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Social posts drafted in your voice</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>A plain look at your numbers every month</span>
								</li>
							</ul>
						</div>
						<div style={{ background: '#FFFFFF', borderRadius: '8px', padding: '40px' }}>
							<h3 style={{ margin: '0 0 22px', fontSize: '32px', letterSpacing: '-0.03em', fontWeight: 600 }}>What we need from you</h3>
							<ul style={{ margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '19px', lineHeight: 1.45 }}>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>The questions your customers ask most</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>Someone who can approve posts</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>Access to your website and analytics</span>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>
			{/* Result */}
			<section style={S.sectionBlue}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<p style={{ margin: '0', fontSize: '19px', fontWeight: 700, color: '#65DADD' }}>LiveCase</p>
							<div>
								<p style={{ margin: '0', fontSize: 'clamp(72px, 9.5vw, 136px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>2.9×</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>visits from search in the 90 days after moving its blog to us</p>
							</div>
							<Link href={to('/use-cases/livecase')} style={S.textLinkTeal}>
								See the LiveCase project
							</Link>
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
			{/* Common questions */}
			<section style={S.sectionGray}>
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
									How long before I see results from Google?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Usually months, not weeks. New sites take longer. You’ll see the numbers each month either way.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Can you guarantee a ranking or a number of leads?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No, and nobody can. We’ll show you what’s moving and what isn’t.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do you use AI to write?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Yes, for drafts. Our team reviews the work and nothing goes live until you approve it.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do I need a new website first?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Not always. If your site is holding you back, we’ll tell you.</p>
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
								<p style={S.faqAnswer}>It depends on how much you want to publish. We agree on the scope and the price in writing before any work starts.</p>
							</details>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
