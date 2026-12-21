"use client"

import { InquiryForm, inquiryField } from "@/components/inquiry/InquiryForm"

const Field = inquiryField<"estimate-follow-up">()

/**
 * The 2027 estimate follow-up form (V5.4 prototype copy). Fields per the
 * inquiry module's `estimate-follow-up` schema; validation, the preview mode
 * and the `@fail.test` failure all come from that module through the shell.
 */
export function EstimateFollowUpForm() {
	return (
		<InquiryForm
			kind="estimate-follow-up"
			heading="Get my two messages"
			reply={
				<>
					We&rsquo;ll email two messages, when to send them and when to stop. Tell us about a typical job. Leave out
					customer names, contact details and files.
				</>
			}
			submitLabel="Get my two messages"
		>
			<Field name="email" label="Reply email">
				{(props) => <input {...props} type="email" required autoComplete="email" />}
			</Field>
			<Field name="quote" label="What do you quote?">
				{(props) => <input {...props} type="text" required />}
			</Field>
			<Field name="decisionTime" label="How long do buyers usually take to decide?">
				{(props) => <input {...props} type="text" required />}
			</Field>
			<Field name="replyOwner" label="Who handles replies?">
				{(props) => <input {...props} type="text" required />}
			</Field>
		</InquiryForm>
	)
}
