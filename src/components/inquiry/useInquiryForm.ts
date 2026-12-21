"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import {
	inquiryModeFromEnv,
	submitInquiry,
	validateInquiry,
	type InquiryErrors,
	type InquiryKind,
	type InquiryOutcome,
} from "@/lib/inquiry"

/**
 * Submit handling shared by the 2027 inquiry forms. Every rule (validation,
 * honeypot, preview vs live, the `@fail.test` failure) comes from
 * `@/lib/inquiry`; this hook only wires its results to the form. Entries stay
 * in the (uncontrolled) inputs on error and on failure; a success clears them.
 */
export function useInquiryForm<K extends InquiryKind>(kind: K) {
	const [errors, setErrors] = useState<InquiryErrors<K>>({})
	const [outcome, setOutcome] = useState<InquiryOutcome | null>(null)
	const [pending, setPending] = useState(false)
	const formRef = useRef<HTMLFormElement>(null)
	// Bumped on every rejected submit so focus moves even when the errors are unchanged.
	const [attempt, setAttempt] = useState(0)

	// Focus after the errors render, so the field is announced with its error.
	useEffect(() => {
		if (attempt === 0 || !formRef.current) return
		const invalid = new Set(Object.keys(errors))
		for (const el of Array.from(formRef.current.elements)) {
			if (el instanceof HTMLElement && invalid.has(el.getAttribute("name") ?? "")) {
				el.focus()
				return
			}
		}
	}, [attempt, errors])

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const form = event.currentTarget
		setOutcome(null)

		const result = validateInquiry(kind, Object.fromEntries(new FormData(form)))
		if (!result.ok) {
			setErrors(result.errors)
			setAttempt((n) => n + 1)
			return
		}
		setErrors({})
		setPending(true)
		let next: InquiryOutcome
		try {
			next = await submitInquiry(kind, result.data, inquiryModeFromEnv())
		} catch (err) {
			// `live` (or a bad mode flag) refuses loudly; the visitor sees the failure state.
			console.error("[inquiry] submit_refused", { kind, error: err instanceof Error ? err.message : err })
			next = "failure"
		}
		setPending(false)
		setOutcome(next)
		if (next === "success") form.reset()
	}

	return { formRef, errors, outcome, pending, onSubmit }
}
