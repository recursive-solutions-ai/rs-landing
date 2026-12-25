"use client"

import { Fragment, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react"
import { submitForm } from "@growth-engine/sdk-client"
import { Icon } from "@/components/rs/Icon"
import { S } from "@/components/rs/styles"
import { TEAM_EMAIL } from "@/data/company"
import { choicesOf, HONEYPOT_FIELD, inputPropsOf, submitContactForm, type PublicContactForm } from "@/lib/contact-form"
import type { ContactFormMode } from "@/lib/contact-form-mode"
import type { FormField } from "@/lib/forms-server"

const CARD: CSSProperties = {
	position: "relative",
	minWidth: "0",
	background: "#FFFFFF",
	color: "#081624",
	borderRadius: "8px",
	boxShadow: "0 30px 80px rgba(0,0,0,.5), 0 0 70px rgba(101,218,221,.16)",
	borderTop: "10px solid #65DADD",
}
const FORM: CSSProperties = { padding: "36px 38px 38px", display: "flex", flexDirection: "column", gap: "18px" }
/** Two short answers side by side, one under the other on phones. */
const PAIR: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "18px" }
const INVALID: CSSProperties = { ...S.field, border: "1.5px solid #B23B3B", boxShadow: "0 0 0 1px #B23B3B" }
const NOTE: CSSProperties = { margin: "0", fontSize: "16px", lineHeight: 1.5, color: "#46566A" }

const inputId = (name: string) => `contact-${name}`

function TeamEmail() {
	return (
		<a href={`mailto:${TEAM_EMAIL}`} style={{ color: "#0A5C64", fontWeight: 700, overflowWrap: "anywhere" }}>
			{TEAM_EMAIL}
		</a>
	)
}

/** Answered on one line, so two of them fit side by side. */
const isShort = (field: FormField) => !choicesOf(field) && field.type !== "textarea" && field.type !== "checkbox"

/** The questions in their order, with neighboring short ones paired up. */
function inRows(fields: readonly FormField[]): FormField[][] {
	const rows: FormField[][] = []
	for (const field of fields) {
		const last = rows.at(-1)
		if (isShort(field) && last?.length === 1 && isShort(last[0])) last.push(field)
		else rows.push([field])
	}
	return rows
}

/**
 * The contact form, drawn from the definition Lucy holds. Browser validation is
 * off; `submitContactForm` decides every result and this only shows it. Entries
 * stay in the (uncontrolled) inputs until a submit succeeds. Then a thank-you
 * takes the form's place.
 */
export function ContactForm({ form, mode, labelledBy }: { form: PublicContactForm; mode: ContactFormMode; labelledBy: string }) {
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [outcome, setOutcome] = useState<"success" | "failure" | null>(null)
	const [pending, setPending] = useState(false)
	// The button waits for the script: before it, a submit would put the entries in the page address.
	const [ready, setReady] = useState(false)
	const formRef = useRef<HTMLFormElement>(null)
	const thanksRef = useRef<HTMLHeadingElement>(null)

	useEffect(() => setReady(true), [])

	// Runs after the errors render, so the field is announced with its error. Every
	// rejected submit sets a new object, so focus moves even when the errors repeat.
	useEffect(() => {
		const invalid = Array.from(formRef.current?.elements ?? []).find((el) => (el.getAttribute("name") ?? "") in errors)
		if (invalid instanceof HTMLElement) invalid.focus()
	}, [errors])

	// The button that had focus is gone, so focus moves to the thank-you, which reads it out.
	useEffect(() => {
		if (outcome === "success") thanksRef.current?.focus()
	}, [outcome])

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const element = event.currentTarget
		setOutcome(null)
		setPending(true)
		const result = await submitContactForm(form.fields, Object.fromEntries(new FormData(element)), {
			mode,
			send: submitForm,
		})
		setPending(false)
		if (result.status === "invalid") {
			setErrors(result.errors)
			return
		}
		setErrors({})
		setOutcome(result.status)
		if (result.status === "success") element.reset()
	}

	return (
		<div className="rs-site" style={CARD}>
			{outcome === "success" ? (
				<div
					style={{ padding: "64px 44px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "18px" }}
				>
					<span
						style={{
							width: "84px",
							height: "84px",
							borderRadius: "50%",
							background: "#65DADD",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<Icon size={42} width={3} color="#081624">
							<path d="M20 6 9 17l-5-5" />
						</Icon>
					</span>
					<h2
						ref={thanksRef}
						tabIndex={-1}
						aria-describedby="contact-thanks"
						style={{ margin: "0", fontSize: "40px", letterSpacing: "-0.04em", fontWeight: 600, outlineOffset: "8px" }}
					>
						Got it. Thank you.
					</h2>
					<p id="contact-thanks" style={{ margin: "0", fontSize: "19px", lineHeight: 1.5, color: "#46566A", maxWidth: "340px" }}>
						{form.successMessage}
					</p>
					{mode === "demo" ? <p style={NOTE}>Preview only. Nothing was sent.</p> : null}
					<button
						type="button"
						onClick={() => setOutcome(null)}
						style={{
							font: "inherit",
							fontSize: "16px",
							fontWeight: 700,
							background: "transparent",
							border: "0",
							borderBottom: "1.5px solid #081624",
							padding: "8px 0 4px",
							color: "#081624",
							cursor: "pointer",
						}}
					>
						Send another note
					</button>
				</div>
			) : (
				<form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={labelledBy} style={FORM}>
					<noscript>
						<p style={{ ...NOTE, fontWeight: 700 }}>
							This form needs JavaScript. Without it, email <TeamEmail />.
						</p>
					</noscript>
					{mode === "demo" ? <p style={NOTE}>Preview only. Use sample details. Nothing is sent.</p> : null}
					{/* Trap for bots: people never see or reach it. The data attributes tell password managers to skip it. */}
					<div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
						<label htmlFor={inputId(HONEYPOT_FIELD)}>Leave this field empty</label>
						<input
							type="text"
							id={inputId(HONEYPOT_FIELD)}
							name={HONEYPOT_FIELD}
							tabIndex={-1}
							autoComplete="off"
							data-1p-ignore
							data-lpignore="true"
							data-bwignore
						/>
					</div>

					{inRows(form.fields).map((row) => {
						const fields = row.map((field) => <Field key={field.name} field={field} error={errors[field.name]} />)
						return isShort(row[0]) ? (
							<div key={row[0].name} style={PAIR}>
								{fields}
							</div>
						) : (
							<Fragment key={row[0].name}>{fields}</Fragment>
						)
					})}

					<button
						type="submit"
						disabled={!ready || pending}
						className="rs-lift"
						style={{
							background: "#65DADD",
							color: "#081624",
							border: "0",
							font: "inherit",
							fontWeight: 700,
							fontSize: "20px",
							padding: "18px 24px",
							borderRadius: "6px",
							cursor: "pointer",
							boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 10px 26px rgba(101,218,221,.4)",
							...(pending ? { opacity: 0.7 } : {}),
						}}
					>
						{form.submitLabel}
					</button>

					{/* Always in the page, so the message is announced when it appears. */}
					<div role="status" className="empty:hidden">
						{outcome === "failure" ? (
							<p
								style={{
									margin: "0",
									padding: "16px 18px",
									background: "#EDF1F4",
									borderLeft: "4px solid #B23B3B",
									fontSize: "17px",
									lineHeight: 1.5,
									fontWeight: 600,
								}}
							>
								We couldn&rsquo;t send this. Your answers are still here. Try again, or email <TeamEmail />.
							</p>
						) : null}
					</div>
				</form>
			)}
		</div>
	)
}

/** "Phone (optional)": the word in brackets is set lighter than the question. */
function Label({ children }: { children: string }) {
	const [, question, optional] = /^(.*?)( ?\(optional\))?$/s.exec(children) ?? []
	return optional ? (
		<>
			{question} <span style={{ fontWeight: 400, color: "#46566A" }}>(optional)</span>
		</>
	) : (
		children
	)
}

/** One question: a visible label, its control, and the error under it when there is one. */
function Field({ field, error }: { field: FormField; error?: string }) {
	const id = inputId(field.name)
	const errorId = `${id}-error`
	const control = {
		id,
		name: field.name,
		required: field.required,
		"aria-invalid": error ? true : undefined,
		"aria-describedby": error ? errorId : undefined,
		style: error ? INVALID : S.field,
	}
	const choices = choicesOf(field)
	const label: ReactNode = (
		<label htmlFor={id} style={{ fontSize: "16px", fontWeight: 600 }}>
			<Label>{field.label}</Label>
		</label>
	)
	return (
		<div style={S.stack6}>
			{field.type === "checkbox" ? (
				<div style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px" }}>
					<input {...control} type="checkbox" style={{ width: "24px", height: "24px", flex: "none", accentColor: "#0A5C64" }} />
					{label}
				</div>
			) : (
				<>
					{label}
					{choices ? (
						<select {...control} defaultValue="">
							<option value="">{field.placeholder || "Choose one"}</option>
							{choices.map((choice) => (
								<option key={choice} value={choice}>
									{choice}
								</option>
							))}
						</select>
					) : field.type === "textarea" ? (
						<textarea {...control} rows={4} placeholder={field.placeholder} />
					) : (
						<input {...control} {...inputPropsOf(field)} placeholder={field.placeholder} />
					)}
				</>
			)}
			{error ? (
				<p id={errorId} style={{ margin: "0", fontSize: "15px", fontWeight: 700, color: "#B23B3B" }}>
					{error}
				</p>
			) : null}
		</div>
	)
}

/** Shown in place of the form when it could not be loaded, so nobody fills in a form that cannot send. */
export function ContactFormUnavailable() {
	return (
		<div className="rs-site" style={{ ...CARD, padding: "36px 38px 38px", alignSelf: "start" }}>
			<p style={{ margin: "0", fontSize: "20px", fontWeight: 600 }}>The contact form is unavailable right now.</p>
			<p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: 1.5 }}>
				Email us at <TeamEmail /> instead.
			</p>
		</div>
	)
}
