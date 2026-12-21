"use client"

import { createContext, useContext } from "react"
import { HONEYPOT_FIELD, type InquiryData, type InquiryKind, type InquiryOutcome } from "@/lib/inquiry"
import { useInquiryForm } from "./useInquiryForm"

// Shared shell for the 2027 inquiry forms (Contact, referral review, estimate
// follow-up). It owns the frame every form needs: browser validation off, the
// honeypot, the reply line with the preview note, the submit button and the
// status. A form only renders its fields, through `inquiryField<K>()`. No
// rules live here: the inquiry module decides what is valid and what a submit
// returns; this only renders it.

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

const CONTROL = `mt-2 block min-h-11 w-full rounded-[3px] border border-base-content/60 bg-white px-3 py-3 text-base font-normal text-base-content aria-invalid:border-2 aria-invalid:border-error ${FOCUS}`

const BUTTON = `mt-8 inline-flex min-h-11 max-w-full items-center gap-2 rounded-[5px] bg-accent px-5 font-bold text-accent-content hover:underline disabled:opacity-70 ${FOCUS}`

const FieldContext = createContext<{ formId: string; errors: Partial<Record<string, string>> } | null>(null)

export function InquiryForm<K extends InquiryKind>({
	kind,
	heading,
	reply,
	submitLabel,
	children,
}: {
	kind: K
	heading: React.ReactNode
	/** The expected email reply, shown above the inputs. */
	reply: React.ReactNode
	submitLabel: string
	children: React.ReactNode
}) {
	const { formRef, errors, outcome, pending, onSubmit } = useInquiryForm(kind)
	const formId = kind
	const headingId = `${formId}-form-h`
	return (
		<form
			ref={formRef}
			noValidate
			onSubmit={onSubmit}
			aria-labelledby={headingId}
			className="relative min-w-0 border-t-4 border-primary bg-white p-[clamp(1.125rem,3vw,3.125rem)]"
		>
			<h2 id={headingId} className="text-[clamp(1.75rem,2.7vw,2.875rem)] font-semibold leading-tight tracking-tight">
				{heading}
			</h2>
			<p className="mt-4">
				{reply}
				<small className="mt-3 block text-[15px] text-base-content/80">Preview only. Use sample details. Nothing is sent.</small>
			</p>
			{/* Hidden trap field; humans never see or fill it (same name as the existing forms). */}
			<div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
				<label htmlFor={`${formId}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
				<input type="text" id={`${formId}-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
			</div>

			<FieldContext.Provider value={{ formId, errors }}>{children}</FieldContext.Provider>

			<button type="submit" disabled={pending} className={BUTTON}>
				{submitLabel}
			</button>
			<InquiryStatus outcome={outcome} />
		</form>
	)
}

export interface InquiryControlProps {
	id: string
	name: string
	"aria-invalid": true | undefined
	"aria-describedby": string | undefined
	className: string
}

type InquiryFieldProps<K extends InquiryKind> = {
	/** A field key of this kind's data, so the name and its error key cannot diverge. */
	name: keyof InquiryData<K> & string
	label: React.ReactNode
	children: (props: InquiryControlProps) => React.ReactNode
}

/**
 * One labeled field inside an `InquiryForm`. The error, when present, sits
 * under the control and is linked to it with `aria-describedby`; the control
 * is marked `aria-invalid`.
 */
function InquiryField({ name, label, children }: InquiryFieldProps<InquiryKind>) {
	const ctx = useContext(FieldContext)
	if (!ctx) throw new Error(`InquiryField "${name}" must be rendered inside an InquiryForm.`)
	const id = `${ctx.formId}-${name}`
	const errorId = `${id}-error`
	const error = ctx.errors[name]
	return (
		<div className="mt-6">
			<label htmlFor={id} className="block font-bold">
				{label}
			</label>
			{children({
				id,
				name,
				"aria-invalid": error ? true : undefined,
				"aria-describedby": error ? errorId : undefined,
				className: CONTROL,
			})}
			{error ? (
				<p id={errorId} className="mt-2 flex gap-1.5 text-sm font-bold text-error">
					<span aria-hidden="true">!</span>
					{error}
				</p>
			) : null}
		</div>
	)
}

/** The field component typed to one kind's field keys; call once at module scope. */
export function inquiryField<K extends InquiryKind>() {
	return InquiryField as (props: InquiryFieldProps<K>) => React.ReactNode
}

/**
 * The submit result, in a polite live region that is always in the page so
 * the message is announced when it appears. No scheduling link, by design.
 */
function InquiryStatus({ outcome }: { outcome: InquiryOutcome | null }) {
	return (
		<div role="status" className="empty:hidden mt-6">
			{outcome === "success" ? (
				<p className="flex gap-2 border-l-4 border-success bg-base-200 p-4 font-bold">
					<span aria-hidden="true">&#10003;</span>
					We received your request. We&rsquo;ll reply by email.
				</p>
			) : outcome === "failure" ? (
				<p className="flex gap-2 border-l-4 border-error bg-base-200 p-4 font-bold">
					<span aria-hidden="true">!</span>
					<span>
						We couldn&rsquo;t send your request. Your entries are still here. Try again, or email{" "}
						<a
							href="mailto:team@recursive-solutions.com"
							className={`rounded-sm text-primary underline underline-offset-4 [overflow-wrap:anywhere] hover:no-underline ${FOCUS}`}
						>
							team@recursive-solutions.com
						</a>
						.
					</span>
				</p>
			) : null}
		</div>
	)
}
