import type { Metadata } from 'next'
import Link from 'next/link'
import { S } from '@/components/rs/styles'
import { ClosingSection } from '@/components/site/ClosingSection'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries', locale, {
		title: 'Help for Professional Firms, Contractors and Startups',
		description: 'Choose your business to see where we can help, from the first referral or estimate to onboarding and billing your clients.',
	})
}

export default async function IndustriesPage({ params }: Props) {
	const { locale } = await params
	const to = (path: string) => localizedPath(path, locale)
	return (
		<div className="rs-site">
			{/* Top (choose a business) */}
			<section style={S.sectionNavy}>
				<div style={{ maxWidth: '1184px', margin: '0 auto', padding: '72px 24px 84px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '44px' }}>
					<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '18px 60px' }}>
						<div style={{ maxWidth: '700px' }}>
							<h1 style={S.h1}>
								How we work with <em style={S.serifTeal}>small businesses.</em>
							</h1>
						</div>
						<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.5, color: '#DDE3E8', maxWidth: '330px' }}>Choose your business to see where we can help.</p>
					</div>
					<div className="rs-tall-cards">
						<Link
							href={to('/industries/professional-services')}
							className="rs-tall-card"
							style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'flex-end' }}
						>
							<img
								className="rs-crop-meeting"
								src="/2027/photos/professional-client-meeting.jpg"
								alt="A client meeting across a conference table."
								style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '66% 50%' }}
								fetchPriority="high"
							/>
							<span className="rs-tall-shade" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(8,22,36,0) 26%, rgba(8,22,36,.94) 70%)' }} />
							<span style={{ position: 'relative', padding: '26px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
								<strong style={{ fontSize: '27px', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 600 }}>Professional services</strong>
								<span style={{ fontSize: '17px', lineHeight: 1.45, color: '#E4EBF1' }}>For tax, financial and consulting firms. Make sure every referral hears back.</span>
								<span style={{ alignSelf: 'flex-start', background: '#65DADD', color: '#081624', fontSize: '16px', fontWeight: 700, padding: '10px 16px', borderRadius: '5px', marginTop: '6px' }}>See how</span>
							</span>
						</Link>
						<Link href={to('/industries/contractors')} className="rs-tall-card" style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'flex-end' }}>
							<img
								className="rs-crop-plans"
								src="/2027/photos/contractors-plans.jpg"
								alt="Two people study construction plans inside an unfinished room."
								style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '79% 50%' }}
							/>
							<span className="rs-tall-shade" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(8,22,36,0) 26%, rgba(8,22,36,.94) 70%)' }} />
							<span style={{ position: 'relative', padding: '26px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
								<strong style={{ fontSize: '27px', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 600 }}>Contractors and trades</strong>
								<span style={{ fontSize: '17px', lineHeight: 1.45, color: '#E4EBF1' }}>Keep every estimate moving while you’re on site.</span>
								<span style={{ alignSelf: 'flex-start', background: '#65DADD', color: '#081624', fontSize: '16px', fontWeight: 700, padding: '10px 16px', borderRadius: '5px', marginTop: '6px' }}>See how</span>
							</span>
						</Link>
						<Link href={to('/industries/startups')} className="rs-tall-card" style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'flex-end' }}>
							<img
								src="/2027/photos/startups-cafe-team.jpg"
								alt="Three café workers review a laptop together."
								style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '52% 50%', filter: 'brightness(1.4)' }}
							/>
							<span className="rs-tall-shade" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(rgba(8,22,36,0) 26%, rgba(8,22,36,.94) 70%)' }} />
							<span style={{ position: 'relative', padding: '26px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
								<strong style={{ fontSize: '27px', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 600 }}>Entrepreneurs and startups</strong>
								<span style={{ fontSize: '17px', lineHeight: 1.45, color: '#E4EBF1' }}>Get ready to book, onboard and bill your first client.</span>
								<span style={{ alignSelf: 'flex-start', background: '#65DADD', color: '#081624', fontSize: '16px', fontWeight: 700, padding: '10px 16px', borderRadius: '5px', marginTop: '6px' }}>See how</span>
							</span>
						</Link>
					</div>
				</div>
			</section>
			{/* What stays the same */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.stack40}>
						<h2 style={S.h2}>What stays the same</h2>
						<div style={S.threeColumns}>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/small-meeting.jpg"
									alt="Three people talk around a table."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '50% 30%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>One team</h3>
									<p style={S.text17}>You work directly with the people building it.</p>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/advisor-and-client.jpg"
									alt="An advisor walks a client through a printed page."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '60% 30%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>Scope and price first</h3>
									<p style={S.text17}>We agree on both before any work starts.</p>
								</div>
							</div>
							<div className="rs-lift" style={S.card}>
								<img
									src="/2027/photos/owner-at-desk.jpg"
									alt="A business owner at his desk."
									style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '60% 30%' }}
									loading="lazy"
									decoding="async"
								/>
								<div style={S.cardBody}>
									<h3 style={S.cardTitle}>You approve what goes out</h3>
									<p style={S.text17}>Nothing your customers see goes live without you.</p>
								</div>
							</div>
						</div>
						<div style={{ background: '#D5F2F2', borderRadius: '8px', padding: '28px 34px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '18px' }}>
							<p style={{ margin: '0', fontSize: '20px', lineHeight: 1.45 }}>
								<strong>Don’t see your business?</strong> If you run a small service business, tell us what you do.
							</p>
							<Link href={to('/contact')} style={S.button}>
								Talk to our team
							</Link>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
