import { TrackView } from "@/components/analytics/GoogleAnalytics"
import { ContactForm, ContactFormUnavailable } from "@/components/contact/ContactForm"
import { S } from "@/components/rs/styles"
import { TeamFaces } from "@/components/rs/Team"
import { contactFormMode } from "@/lib/contact-form-mode"
import { getContactForm, getContactFormFixture } from "@/lib/forms-server"

// The questions come from Lucy on every request, so an edit there shows without a deploy.
export const dynamic = "force-dynamic"

// Read when the module loads, so a bad CONTACT_FORM_MODE fails the build, not a visitor.
const MODE = contactFormMode()

const NEXT = ["Our team reads your note.", "We reply by email.", "We tell you where we’d start and what it would take."]

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
	// Development only: `/contact?form-fixture=1` shows a sample form, and never sends it.
	const fixture = "form-fixture" in (await searchParams) ? await getContactFormFixture() : null
	const form = fixture ?? (await getContactForm())
	return (
		<div className="rs-site">
			<TrackView event="contact_view" />
			<section style={S.sectionNavy}>
				<div
					aria-hidden="true"
					className="rs-desktop-only rs-lights"
					style={{ position: "absolute", right: "0", bottom: "40px", width: "100%", pointerEvents: "none" }}
				>
					<img
						src="/2027/ribbons/flow.webp"
						alt=""
						style={{ display: "block", width: "100%", height: "auto", filter: "drop-shadow(0 20px 26px rgba(0,0,0,.45))" }}
						width="2880"
						height="1120"
					/>
					<img src="/2027/ribbons/flow-light.webp" alt="" className="rs-light rs-light-across" style={S.fill} />
				</div>
				<div className="rs-top-inner" style={{ padding: "80px 24px 100px" }}>
					<div className="rs-top-grid" style={{ alignItems: "start" }}>
						<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
							<h1 id="contact-h" style={S.h1}>
								Tell us what’s <em style={S.serifTeal}>on your plate.</em>
							</h1>
							<p style={S.lead}>You don’t need a plan. Tell us what’s eating your time, and we’ll tell you where we’d start.</p>
							<TeamFaces />
							<p style={{ margin: "0", fontSize: "20px", fontWeight: 700, color: "#65DADD" }}>
								Our team will reply within one business day.
							</p>
							<div
								style={{
									background: "#13293E",
									borderRadius: "8px",
									padding: "28px",
									display: "flex",
									flexDirection: "column",
									gap: "18px",
								}}
							>
								<h2 style={{ margin: "0", fontSize: "24px", fontWeight: 600, letterSpacing: "-0.02em", color: "#F9F8F4" }}>
									What happens next
								</h2>
								{NEXT.map((step, i) => (
									<div key={step} style={{ display: "flex", gap: "18px", alignItems: "center" }}>
										<span
											style={{
												background: "#65DADD",
												color: "#081624",
												borderRadius: "50%",
												width: "48px",
												height: "48px",
												flex: "none",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												fontSize: "21px",
												fontWeight: 700,
											}}
										>
											{i + 1}
										</span>
										<span style={{ fontSize: "20px", lineHeight: 1.4, color: "#F9F8F4" }}>{step}</span>
									</div>
								))}
							</div>
						</div>
						{form ? <ContactForm form={form} mode={fixture ? "demo" : MODE} labelledBy="contact-h" /> : <ContactFormUnavailable />}
					</div>
				</div>
			</section>
		</div>
	)
}
