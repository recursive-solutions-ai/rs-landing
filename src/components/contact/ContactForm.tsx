"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { submitForm } from "@growth-engine/sdk-client"
import { BUTTON } from "@/components/site/blocks"
import { TEAM_EMAIL } from "@/data/company"
import { choicesOf, HONEYPOT_FIELD, inputPropsOf, submitContactForm, type PublicContactForm } from "@/lib/contact-form"
import type { ContactFormMode } from "@/lib/contact-form-mode"
import type { FormField } from "@/lib/forms-server"

const PANEL = "min-w-0 border-t-4 border-primary bg-white p-[clamp(1.125rem,3vw,3.125rem)]"
const CONTROL =
	"mt-2 block min-h-11 w-full rounded-[3px] border border-base-content/60 bg-white px-3 py-3 text-base font-normal text-base-content placeholder:text-base-content/70 aria-invalid:border-2 aria-invalid:border-error focus-ring-light"
const EMAIL_LINK =
	"rounded-sm text-primary underline underline-offset-4 [overflow-wrap:anywhere] hover:text-base-content focus-ring-light"

const inputId = (name: string) => `contact-${name}`

function TeamEmail() {
	return (
		<a href={`mailto:${TEAM_EMAIL}`} className={EMAIL_LINK}>
			{TEAM_EMAIL}
		</a>
	)
}

/**
 * The contact form, drawn from the definition Lucy holds. Browser validation is
 * off; `submitContactForm` decides every result and this only shows it. Entries
 * stay in the (uncontrolled) inputs until a submit succeeds.
 */
export function ContactForm({ form, mode, labelledBy }: { form: PublicContactForm; mode: ContactFormMode; labelledBy: string }) {
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [outcome, setOutcome] = useState<"success" | "failure" | null>(null)
	const [pending, setPending] = useState(false)
	// The button waits for the script: before it, a submit would put the entries in the page address.
	const [ready, setReady] = useState(false)
	const formRef = useRef<HTMLFormElement>(null)

	useEffect(() => setReady(true), [])

	// Runs after the errors render, so the field is announced with its error. Every
	// rejected submit sets a new object, so focus moves even when the errors repeat.
	useEffect(() => {
		const invalid = Array.from(formRef.current?.elements ?? []).find(
			(el) => (el.getAttribute("name") ?? "") in errors,
		)
		if (invalid instanceof HTMLElement) invalid.focus()
	}, [errors])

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
		<form
			ref={formRef}
			noValidate
			onSubmit={onSubmit}
			aria-labelledby={labelledBy}
			className={`${PANEL} relative`}
		>
			<noscript>
				<p className="mb-6 font-bold">
					This form needs JavaScript. Without it, email <TeamEmail />.
				</p>
			</noscript>
			{mode === "demo" ? (
				<p className="mb-6 text-[15px] text-base-content/80">Preview only. Use sample details. Nothing is sent.</p>
			) : null}
			{/* Trap for bots: people never see or reach it. The data attributes tell password managers to skip it. */}
			<div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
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

			<div className="grid gap-6">
				{form.fields.map((field) => (
					<Field key={field.name} field={field} error={errors[field.name]} />
				))}
			</div>

			<button
				type="submit"
				disabled={!ready || pending}
				className={`${BUTTON.light} mt-8 disabled:pointer-events-none ${pending ? "opacity-70" : ""}`}
			>
				{form.submitLabel}
			</button>

			{/* Always in the page, so the message is announced when it appears. */}
			<div role="status" className="mt-6 empty:hidden">
				{outcome === "success" ? (
					<div className="border-l-4 border-success bg-base-200 p-4">
						<p className="font-bold">{form.successMessage}</p>
						{mode === "demo" ? <p className="mt-2 text-[15px]">Preview only. Nothing was sent.</p> : null}
					</div>
				) : outcome === "failure" ? (
					<p className="border-l-4 border-error bg-base-200 p-4 font-bold">
						We couldn&rsquo;t send this. Your answers are still here. Try again, or email <TeamEmail />.
					</p>
				) : null}
			</div>
		</form>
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
	}
	const choices = choicesOf(field)
	const label = (
		<label htmlFor={id} className="block font-bold">
			{field.label}
		</label>
	)
	return (
		<div className="min-w-0">
			{field.type === "checkbox" ? (
				<div className="flex min-h-11 items-center gap-3">
					<input
						{...control}
						type="checkbox"
						className="size-6 shrink-0 accent-primary aria-invalid:outline-2 aria-invalid:outline-error focus-ring-light"
					/>
					{label}
				</div>
			) : (
				<>
					{label}
					{choices ? (
						<select {...control} defaultValue="" className={CONTROL}>
							<option value="">{field.placeholder || "Choose one"}</option>
							{choices.map((choice) => (
								<option key={choice} value={choice}>
									{choice}
								</option>
							))}
						</select>
					) : field.type === "textarea" ? (
						<textarea {...control} rows={4} placeholder={field.placeholder} className={CONTROL} />
					) : (
						<input
							{...control}
							{...inputPropsOf(field)}
							placeholder={field.placeholder}
							className={CONTROL}
						/>
					)}
				</>
			)}
			{error ? (
				<p id={errorId} className="mt-2 text-sm font-bold text-error">
					{error}
				</p>
			) : null}
		</div>
	)
}

/** Shown in place of the form when it could not be loaded, so nobody fills in a form that cannot send. */
export function ContactFormUnavailable() {
	return (
		<div className={`${PANEL} self-start`}>
			<p className="font-bold">The contact form is unavailable right now.</p>
			<p className="mt-3">
				Email us at <TeamEmail /> instead.
			</p>
		</div>
	)
}
