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
	return canonicalMetadata('/services/operate', locale, {
		title: 'Onboarding, Scheduling, Billing and Reporting Setup',
		description: 'We set up and connect the systems behind your work so everyone uses the same information.',
	})
}

export default async function OperatePage({ params }: Props) {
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
									Set up the work so it doesn’t <em style={S.serifTeal}>depend on you.</em>
								</h1>
								<p style={S.lead}>We build the systems. Your team stays in charge of the decisions.</p>
								<div style={{ paddingTop: '6px' }}>
									<Link href={to('/contact')} className="rs-lift" style={S.buttonBig}>
										Talk to our team
									</Link>
								</div>
							</div>
							<div style={S.topSide}>
								<div className="rs-scene" style={{ position: 'relative', margin: '0 -64px 0 -22px' }}>
									<div aria-hidden="true" style={{ position: 'absolute', inset: '14% 4% -4%', background: 'radial-gradient(closest-side, rgba(46,107,214,.5), rgba(46,107,214,0))' }} />
									<div style={{ position: 'relative', aspectRatio: '1400 / 756' }}>
										<img src="/2027/ribbons/loop.webp" alt="A continuous loop." style={{ display: 'block', width: '100%', height: '100%' }} />
										<svg aria-hidden="true" viewBox="0 0 1600 864" className="rs-light rs-loop" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }}>
											<defs>
												<filter id="rs-lt3b" filterUnits="userSpaceOnUse" x="-150" y="-150" width="1900" height="1164">
													<feGaussianBlur stdDeviation="24" />
												</filter>
												<clipPath id="rs-lt3c">
													<path
														d="M-200 -200 H1800 V1064 H-200 Z M977 219 950 234 923 249 897 265 871 282 846 299 821 317 797 334 773 352 749 369 726 387 703 404 680 419 657 435 634 449 612 463 590 476 568 488 547 499 623 655 650 641 676 626 703 611 728 594 753 577 778 561 803 544 827 527 851 511 875 494 899 477 922 461 945 446 968 430 991 416 1013 402 1035 390 1057 378 Z"
														clipRule="evenodd"
													/>
												</clipPath>
												<mask id="rs-lt3" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="864">
													<g>
														<g filter="url(#rs-lt3b)">
															<path
																d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.2"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '27', strokeDasharray: '27 73' } as CSSProperties}
															/>
															<path
																d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.3"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '19', strokeDasharray: '19 81' } as CSSProperties}
															/>
															<path
																d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.42"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '12', strokeDasharray: '12 88' } as CSSProperties}
															/>
															<path
																d="M800 439 824 422 847 405 871 388 895 372 915 358 939 343 964 328 988 314 1013 300 1038 288 1063 277 1088 268 1113 260 1138 254 1158 250 1183 248"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.75"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '6', strokeDasharray: '6 94' } as CSSProperties}
															/>
														</g>
													</g>
													<g clipPath="url(#rs-lt3c)">
														<g filter="url(#rs-lt3b)">
															<path
																d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.2"
																strokeWidth="270"
																pathLength="76.2"
																className="rs-light-path"
																style={{ '--o': '38.9', strokeDasharray: '27 73' } as CSSProperties}
															/>
															<path
																d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.3"
																strokeWidth="270"
																pathLength="76.2"
																className="rs-light-path"
																style={{ '--o': '30.9', strokeDasharray: '19 81' } as CSSProperties}
															/>
															<path
																d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.42"
																strokeWidth="270"
																pathLength="76.2"
																className="rs-light-path"
																style={{ '--o': '23.9', strokeDasharray: '12 88' } as CSSProperties}
															/>
															<path
																d="M1150 252 1179 248 1203 247 1230 248 1257 253 1282 261 1306 272 1327 286 1346 302 1360 319 1373 340 1383 364 1390 388 1393 414 1392 440 1387 465 1380 486 1369 510 1354 531 1337 550 1317 567 1295 581 1271 592 1250 599 1224 604 1197 607 1169 607 1141 604 1114 599 1086 591 1062 583 1034 572 1007 559 980 545 953 530 926 513 900 496 878 481 852 462 826 444 800 425 774 406 748 388 722 369 699 354 673 337 646 321 619 305 591 291 563 279 535 268 511 260 482 253 454 248 426 245 398 246 371 249 344 255 323 263 299 275 277 290 258 308 241 329 228 351 218 376 212 398 208 424 208 451 212 477 220 503 231 526 245 548 260 565 279 582 301 597 324 608 349 616 376 622 403 624 426 624 455 621"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.75"
																strokeWidth="270"
																pathLength="76.2"
																className="rs-light-path"
																style={{ '--o': '17.9', strokeDasharray: '6 94' } as CSSProperties}
															/>
														</g>
													</g>
													<g>
														<g filter="url(#rs-lt3b)">
															<path
																d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.2"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '113.9', strokeDasharray: '27 73' } as CSSProperties}
															/>
															<path
																d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.3"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '105.9', strokeDasharray: '19 81' } as CSSProperties}
															/>
															<path
																d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.42"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '98.9', strokeDasharray: '12 88' } as CSSProperties}
															/>
															<path
																d="M422 624 447 622 467 619 491 613 516 606 540 597 565 587 589 576 613 563 637 549 661 535 685 520 705 507 729 490 753 474 776 457 800 439"
																fill="none"
																stroke="#FFFFFF"
																strokeOpacity="0.75"
																strokeWidth="270"
																pathLength="13.1"
																className="rs-light-path"
																style={{ '--o': '92.9', strokeDasharray: '6 94' } as CSSProperties}
															/>
														</g>
													</g>
												</mask>
											</defs>
											<image href="/2027/ribbons/loop-light.webp" x="0" y="0" width="1600" height="864" mask="url(#rs-lt3)" />
										</svg>
									</div>
									<div className="rs-notes" aria-hidden="true">
										<div className="rs-note rs-note-1" style={{ left: 'min(1%, calc(100% - 318px))', top: '-7%' }}>
											<span style={S.noteIcon}>
												<Icon size={21} width={2.2} color="#65DADD">
													<path d="M13 5h8" />
													<path d="M13 12h8" />
													<path d="M13 19h8" />
													<path d="m3 17 2 2 4-4" />
													<path d="m3 7 2 2 4-4" />
												</Icon>
											</span>
											<span style={S.shrink}>
												<strong style={S.noteTitle}>Onboarding</strong>
												<span style={S.noteText}>Welcome steps sent</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
										<div className="rs-note rs-note-2" style={{ left: 'min(54%, calc(100% - 318px))', top: '-7%' }}>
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
												<strong style={S.noteTitle}>Scheduling</strong>
												<span style={S.noteText}>Reminder sent</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
										<div className="rs-note rs-note-3" style={{ left: 'min(54%, calc(100% - 318px))', top: '85%' }}>
											<span style={S.noteIcon}>
												<Icon size={21} width={2.2} color="#65DADD">
													<path d="M12 17V7" />
													<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
													<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
												</Icon>
											</span>
											<span style={S.shrink}>
												<strong style={S.noteTitle}>Billing</strong>
												<span style={S.noteText}>Invoice paid</span>
											</span>
											<span style={S.tickSmall}>
												<Icon size={14} width={3.4} color="#081624">
													<path d="M20 6 9 17l-5-5" />
												</Icon>
											</span>
										</div>
										<div className="rs-note rs-note-4" style={{ left: 'min(1%, calc(100% - 318px))', top: '85%' }}>
											<span style={S.noteIcon}>
												<Icon size={21} width={2.2} color="#65DADD">
													<path d="M3 3v16a2 2 0 0 0 2 2h16" />
													<path d="M18 17V9" />
													<path d="M13 17V5" />
													<path d="M8 17v-3" />
												</Icon>
											</span>
											<span style={S.shrink}>
												<strong style={S.noteTitle}>Reporting</strong>
												<span style={S.noteText}>Weekly numbers ready</span>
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
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You’re the one who remembers everything.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>Your team types the same information into more than one place.</span>
							</div>
							<div style={S.tintCardWide}>
								<span style={{ background: '#081624', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
									<Icon size={20} width={3} color="#65DADD">
										<path d="M20 6 9 17l-5-5" />
									</Icon>
								</span>
								<span style={{ fontSize: '23px', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.02em' }}>You can’t get a number without asking someone to pull it.</span>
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
							<div style={S.threeColumns}>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/welcoming-clients.jpg"
										alt="A woman with a tablet welcomes two clients."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '45% 40%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Onboarding</h3>
										<p style={S.text17}>New clients get the right steps in the right order.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/owner-on-a-call.jpg"
										alt="A business owner takes a call at her desk."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '85% 40%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Scheduling</h3>
										<p style={S.text17}>Bookings, confirmations and reminders go out without anyone sending them.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/billing-paperwork.jpg"
										alt="Two people go over paperwork with a calculator."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '50% 40%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Billing</h3>
										<p style={S.text17}>Invoices and reminders go out on time, and your team gets a heads-up when one needs attention.</p>
									</div>
								</div>
							</div>
							<div style={S.threeColumns}>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/financial-bar-chart.jpg"
										alt="Two people discuss a printed bar chart."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '72% 50%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Reporting</h3>
										<p style={S.text17}>Daily, weekly and monthly reports build themselves.</p>
									</div>
								</div>
								<div className="rs-lift" style={S.card}>
									<img
										src="/2027/photos/laptop-custom-tools.jpg"
										alt="Someone works on a laptop."
										style={{ display: 'block', width: '100%', aspectRatio: '16 / 9.4', objectFit: 'cover', objectPosition: '70% 50%' }}
										loading="lazy"
										decoding="async"
									/>
									<div style={S.cardBody}>
										<h3 style={S.cardTitle}>Custom tools</h3>
										<p style={S.text17}>When software off the shelf doesn’t fit, we build what you need.</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* Software audit */}
			<section style={S.sectionWhite}>
				<div style={S.wrap}>
					<div style={S.twoColumns}>
						<div style={S.stack22}>
							<h2 style={S.h2}>
								Start with a <span style={{ fontFamily: 'var(--font-source-serif), Georgia, serif', fontStyle: 'italic', fontWeight: 400 }}>software audit.</span>
							</h2>
							<p style={{ margin: '0', lineHeight: 1.55, color: '#46566A', fontSize: '21px' }}>Before we suggest anything new, we look at what you already pay for.</p>
							<ul style={{ margin: '6px 0 0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '19px', lineHeight: 1.4 }}>
								<li style={S.row14}>
									<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
										<Icon size={16} width={3.2} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>What you use, and what you only pay for</span>
								</li>
								<li style={S.row14}>
									<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
										<Icon size={16} width={3.2} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Tools that do the same job</span>
								</li>
								<li style={S.row14}>
									<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
										<Icon size={16} width={3.2} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Paid seats nobody is using</span>
								</li>
								<li style={S.row14}>
									<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
										<Icon size={16} width={3.2} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Software that would suit you better, and what a switch would take</span>
								</li>
								<li style={S.row14}>
									<span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#081624', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
										<Icon size={16} width={3.2} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>What should connect, so nobody types things twice</span>
								</li>
							</ul>
							<p style={{ margin: '0', lineHeight: 1.55, fontSize: '19px', fontWeight: 600, color: '#081624', paddingTop: '6px' }}>You get a plain list: what to keep, what to cut and what to connect.</p>
						</div>
						<div>
							<div className="rs-audit" style={{ background: '#FFFFFF', color: '#081624', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 26px 60px rgba(8,22,36,.2)' }}>
								<div
									style={{
										background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)',
										color: '#FFFFFF',
										padding: '24px 30px',
										display: 'flex',
										flexWrap: 'wrap',
										justifyContent: 'space-between',
										alignItems: 'center',
										gap: '8px 20px',
									}}
								>
									<strong style={{ fontSize: '23px', letterSpacing: '-0.02em', fontWeight: 600 }}>What an audit can turn up</strong>
									<span style={{ fontSize: '16px', fontWeight: 700, color: '#65DADD' }}>Example</span>
								</div>
								<ul style={{ margin: '0', padding: '10px 30px 12px', listStyle: 'none' }}>
									<li style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '15px 0', borderTop: '0' }}>
										<span style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#D5F2F2', color: '#0A5C64', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											<Icon size={21}>
												<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
												<path d="M16 3.128a4 4 0 0 1 0 7.744" />
												<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
												<circle cx="9" cy="7" r="4" />
											</Icon>
										</span>
										<span style={S.shrink}>
											<strong style={{ display: 'block', fontSize: '18px', lineHeight: 1.3, fontWeight: 600 }}>Client database</strong>
											<span style={{ display: 'block', fontSize: '16px', lineHeight: 1.4, color: '#46566A' }}>Everyone uses it</span>
										</span>
										<span style={{ fontSize: '16px', fontWeight: 700, padding: '7px 13px', borderRadius: '5px', whiteSpace: 'nowrap', background: '#65DADD', color: '#081624', boxShadow: 'none' }}>Keep</span>
									</li>
									<li style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '15px 0', borderTop: '1px solid #DCE3E9' }}>
										<span style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#D5F2F2', color: '#0A5C64', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											<Icon size={21}>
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
											<strong style={{ display: 'block', fontSize: '18px', lineHeight: 1.3, fontWeight: 600 }}>Scheduling</strong>
											<span style={{ display: 'block', fontSize: '16px', lineHeight: 1.4, color: '#46566A' }}>Works, but isn’t connected</span>
										</span>
										<span style={{ fontSize: '16px', fontWeight: 700, padding: '7px 13px', borderRadius: '5px', whiteSpace: 'nowrap', background: '#65DADD', color: '#081624', boxShadow: 'none' }}>Connect</span>
									</li>
									<li style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '15px 0', borderTop: '1px solid #DCE3E9' }}>
										<span style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#D5F2F2', color: '#0A5C64', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											<Icon size={21}>
												<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
											</Icon>
										</span>
										<span style={S.shrink}>
											<strong style={{ display: 'block', fontSize: '18px', lineHeight: 1.3, fontWeight: 600 }}>File storage</strong>
											<span style={{ display: 'block', fontSize: '16px', lineHeight: 1.4, color: '#46566A' }}>9 seats paid for, 5 in use</span>
										</span>
										<span style={{ fontSize: '16px', fontWeight: 700, padding: '7px 13px', borderRadius: '5px', whiteSpace: 'nowrap', background: '#65DADD', color: '#081624', boxShadow: 'none' }}>Drop 4 seats</span>
									</li>
									<li style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '15px 0', borderTop: '1px solid #DCE3E9' }}>
										<span style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#EDF1F4', color: '#46566A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											<Icon size={21}>
												<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
												<rect x="2" y="4" width="20" height="16" rx="2" />
											</Icon>
										</span>
										<span style={S.shrink}>
											<strong style={{ display: 'block', fontSize: '18px', lineHeight: 1.3, fontWeight: 600 }}>Email tool</strong>
											<span style={{ display: 'block', fontSize: '16px', lineHeight: 1.4, color: '#46566A' }}>Your client database does this</span>
										</span>
										<span style={{ fontSize: '16px', fontWeight: 700, padding: '7px 13px', borderRadius: '5px', whiteSpace: 'nowrap', background: '#FFFFFF', color: '#081624', boxShadow: 'inset 0 0 0 1.5px #6B7F91' }}>Cut</span>
									</li>
									<li style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '15px 0', borderTop: '1px solid #DCE3E9' }}>
										<span style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#EDF1F4', color: '#46566A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											<Icon size={21}>
												<path d="M12 17V7" />
												<path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
												<path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
											</Icon>
										</span>
										<span style={S.shrink}>
											<strong style={{ display: 'block', fontSize: '18px', lineHeight: 1.3, fontWeight: 600 }}>Old invoicing app</strong>
											<span style={{ display: 'block', fontSize: '16px', lineHeight: 1.4, color: '#46566A' }}>No one has signed in since spring</span>
										</span>
										<span style={{ fontSize: '16px', fontWeight: 700, padding: '7px 13px', borderRadius: '5px', whiteSpace: 'nowrap', background: '#FFFFFF', color: '#081624', boxShadow: 'inset 0 0 0 1.5px #6B7F91' }}>Cut</span>
									</li>
								</ul>
								<p style={{ margin: '0', background: '#D5F2F2', padding: '20px 30px', fontSize: '20px', lineHeight: 1.35, fontWeight: 600, letterSpacing: '-0.01em' }}>Five tools before. Three after, and they share information.</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* How it works */}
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
									<linearGradient id="rs-g3" x1="0" y1="0" x2="1" y2="1">
										<stop offset="0" stopColor="#2E6BD6" />
										<stop offset="0.55" stopColor="#65DADD" />
										<stop offset="1" stopColor="#2FD3B0" />
									</linearGradient>
								</defs>
								<path d="M31 38 C 136 -8 217 -8 322 38 C 427 84 508 84 613 38 C 718 -8 799 -8 904 38 C 988 84 1052 84 1136 38" stroke="url(#rs-g3)" strokeWidth="7" />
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
									<h3 style={S.stepTitle}>Map the work</h3>
									<p style={S.text17Light}>We learn how it runs today and where it gets stuck.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>2</span>
									<h3 style={S.stepTitle}>Fix one thing first</h3>
									<p style={S.text17Light}>We start with the step that costs you the most time.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>3</span>
									<h3 style={S.stepTitle}>Test it with your team</h3>
									<p style={S.text17Light}>We run it on real work and adjust before anyone depends on it.</p>
								</div>
								<div style={S.step}>
									<span style={S.stepNumber}>4</span>
									<h3 style={S.stepTitle}>Hand it over or stay on</h3>
									<p style={S.text17Light}>We show your team how it works, then step back or keep improving it.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* What you get, what we need */}
			<section style={S.sectionGray}>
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
									<span>Everyone working from the same information</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Reminders that go out on their own, with a person named when something needs attention</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#081624', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#65DADD">
											<path d="M20 6 9 17l-5-5" />
										</Icon>
									</span>
									<span>Reports you don’t have to build</span>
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
									<span>Someone who knows how the work runs today</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>A list of the software you use</span>
								</li>
								<li style={S.row14}>
									<span style={{ background: '#D5F2F2', borderRadius: '50%', padding: '6px', display: 'flex', marginTop: '1px' }}>
										<Icon size={17} width={2.8} color="#0A5C64">
											<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
											<circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
										</Icon>
									</span>
									<span>Access to only what the job needs</span>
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
							<p style={{ margin: '0', fontSize: '19px', fontWeight: 700, color: '#65DADD' }}>Roadmap Tax</p>
							<div>
								<p style={{ margin: '0', fontSize: 'clamp(72px, 9.5vw, 136px)', lineHeight: 0.95, whiteSpace: 'nowrap', letterSpacing: '-0.055em', fontWeight: 600, color: '#FFFFFF' }}>85%</p>
								<p style={{ margin: '14px 0 0', fontSize: '23px', lineHeight: 1.4, textWrap: 'balance', color: '#E4EBF1' }}>less in unpaid invoices</p>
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
									Will this replace my team?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>No. It takes the repeat work off them. Your team still makes the decisions.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									What happens if something breaks?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>If we work with you on an ongoing basis, tell us and we fix it. For a one-time project, we agree on support before we start.</p>
							</details>
							<details style={S.faq}>
								<summary style={S.faqQuestion}>
									Do we own what you build?
									<span className="rs-plus" style={S.tick}>
										<Icon size={18} width={2.6} color="#081624">
											<path d="M5 12h14" />
											<path d="M12 5v14" />
										</Icon>
									</span>
								</summary>
								<p style={S.faqAnswer}>Yes. Once it’s paid for, the custom work we build for you is yours. If we used our own tools in it, you can keep using them as part of what we built.</p>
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
								<p style={S.faqAnswer}>It depends on the job. We agree on the scope and the price in writing before any work starts.</p>
							</details>
						</div>
					</div>
				</div>
			</section>
			<ClosingSection locale={locale} />
		</div>
	)
}
