"use client"

import {
	CONTACT_SERVICE_GROUPS,
	HELP_ME_CHOOSE,
	type ContactContext,
	type ContactServiceOption,
} from "@/lib/inquiry"
import { InquiryForm, inquiryField } from "@/components/inquiry/InquiryForm"

const Field = inquiryField<"contact">()

/**
 * The 2027 Contact inquiry form (V5.4 prototype copy). The service dropdown is
 * grouped Grow, Operate, Launch; the server passes the preselected option from
 * `contactContextFromParams`, and the visitor can change it. Browser
 * validation is off: errors come from the inquiry module, shown per field.
 */
export function ContactInquiryForm({ context }: { context: ContactContext }) {
	const option = (o: ContactServiceOption) => (
		<option key={o.value} value={o.value}>
			{o.label}
		</option>
	)
	const helpMeChoose = context.options.filter((o) => o.value === HELP_ME_CHOOSE)
	// Added industry options (no group) follow the groups, as in the prototype.
	const industries = context.options.filter((o) => !o.group && o.value !== HELP_ME_CHOOSE)

	return (
		<InquiryForm
			kind="contact"
			heading="Discuss a project"
			reply="You’ll get an email confirmation. Jake will review your request and follow up by email."
			submitLabel="Send my inquiry"
		>
			<Field name="service" label="Service of interest">
				{(props) => (
					<select {...props} defaultValue={context.selected}>
						{helpMeChoose.map(option)}
						{CONTACT_SERVICE_GROUPS.map((group) => (
							<optgroup key={group} label={group}>
								{context.options.filter((o) => o.group === group).map(option)}
							</optgroup>
						))}
						{industries.map(option)}
					</select>
				)}
			</Field>
			<Field name="business" label="Business or trade">
				{(props) => <input {...props} type="text" required autoComplete="organization" />}
			</Field>
			<Field name="email" label="Reply email">
				{(props) => <input {...props} type="email" required autoComplete="email" />}
			</Field>
			<Field name="name" label="Your name (optional)">
				{(props) => <input {...props} type="text" autoComplete="name" />}
			</Field>
			<Field name="request" label="What could we help with? Leave out private details.">
				{(props) => <textarea {...props} rows={3} required />}
			</Field>
		</InquiryForm>
	)
}
