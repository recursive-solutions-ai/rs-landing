/**
 * A stand-in for the `contact-us` row in Lucy, for tests and for
 * `/contact?form-fixture=1` on the development server. It has the seven
 * questions of the December 23 brief, plus the settings that must never reach
 * a browser. Every address is made up, and the field names are ours: only the
 * live form knows the real ones.
 */
export const CONTACT_FORM_ROW = {
	id: 'fixture-contact-us',
	slug: 'contact-us',
	name: 'Contact us',
	description: null,
	status: 'active',
	fields: JSON.stringify([
		{ name: 'message', label: 'What\u2019s on your plate?', type: 'textarea', required: false, placeholder: 'Tell us what\u2019s taking up your time', order: 7 },
		{ name: 'name', label: 'Name', type: 'text', required: true, order: 1 },
		{ name: 'email', label: 'Email', type: 'email', required: true, order: 2 },
		{ name: 'phone', label: 'Phone (optional)', type: 'tel', required: false, order: 3 },
		{ name: 'company', label: 'Business name', type: 'text', required: true, order: 4 },
		{
			name: 'need',
			label: 'What do you need?',
			type: 'select',
			required: true,
			options: [
				'Launch: getting a business ready',
				'Grow: getting found by more customers',
				'Operate: setting up how the work runs',
				'Not sure yet',
			],
			order: 5,
		},
		{
			name: 'source',
			label: 'How did you hear about us?',
			type: 'select',
			required: true,
			options: ['Referral', 'LinkedIn', 'Email from us', 'Google search', 'ChatGPT or another AI assistant', 'Our blog', 'Other'],
			order: 6,
		},
	]),
	settings: JSON.stringify({
		submitButtonText: 'Send to our team',
		successMessage: 'Thanks. Our team will read this and reply within one business day.',
		notifyEmails: ['alerts-one@staff.example', 'alerts-two@staff.example'],
		replyToEmail: 'replies@staff.example',
		sendConfirmationEmail: true,
		confirmationEmailSubject: 'Fixture reply subject',
		confirmationEmailMessage: '<p>Fixture reply body</p>',
	}),
}
