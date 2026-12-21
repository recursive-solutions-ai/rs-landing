"use client"

import { InquiryForm, inquiryField } from "@/components/inquiry/InquiryForm"

const Field = inquiryField<"referral-review">()

/**
 * The 2027 referral review form (V5.4 prototype copy). Fields per the inquiry
 * module's `referral-review` schema; validation, the preview mode and the
 * `@fail.test` failure all come from that module through the shell.
 */
export function ReferralReviewForm() {
	return (
		<InquiryForm
			kind="referral-review"
			heading="Request my free referral review"
			reply={<>We&rsquo;ll email three website changes, a sample response and a plan for covering busy days.</>}
			submitLabel="Get my free referral review"
		>
			<Field name="email" label="Reply email">
				{(props) => <input {...props} type="email" required autoComplete="email" />}
			</Field>
			<Field name="website" label="Website address">
				{(props) => <input {...props} type="url" required autoComplete="url" placeholder="https://example.com" />}
			</Field>
			<Field name="service" label="Service people ask about">
				{(props) => <input {...props} type="text" required />}
			</Field>
		</InquiryForm>
	)
}
