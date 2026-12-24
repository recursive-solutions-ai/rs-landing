import { LegalDocument } from '@/components/site/LegalDocument'
import { getDictionary, t } from '@/i18n'
import { CLICK_SESSION_KEY, CONSENT_KEY } from '@/lib/analytics-consent'
import { localizedPath } from '@/lib/i18n-utils'

/**
 * On phones each cookie becomes a block with its own labels (`.cookie-table` in globals.css). Browsers
 * stop treating a table laid out that way as one, so the roles say it is; the labels are hidden from
 * screen readers, which read the column headings.
 */
function CookieTable({ rows }: { rows: ReadonlyArray<readonly [cookie: string, purpose: string, duration: string]> }) {
	return (
		<table role="table" className="cookie-table">
			<thead role="rowgroup">
				<tr role="row">
					<th role="columnheader" scope="col">Cookie</th>
					<th role="columnheader" scope="col">Purpose</th>
					<th role="columnheader" scope="col">Duration</th>
				</tr>
			</thead>
			<tbody role="rowgroup">
				{rows.map(([cookie, purpose, duration]) => (
					<tr key={cookie} role="row">
						<th role="rowheader" scope="row"><code>{cookie}</code></th>
						<td role="cell"><span aria-hidden="true" className="cookie-label">Purpose</span>{purpose}</td>
						<td role="cell"><span aria-hidden="true" className="cookie-label">Duration</span>{duration}</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}

export default async function CookiesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	const dict = await getDictionary(locale)

	return (
		<LegalDocument title={t(dict, 'page.cookie.policy')} updated="December 2026">
			<p>
				This Cookie Policy explains what cookies are, how we use them on our
				website, and how you can manage your preferences. This policy should be
				read alongside our{' '}
				<a href={localizedPath('/privacy', locale)}>Privacy Policy</a>.
			</p>

			<section>
				<h2>1. What Are Cookies</h2>
				<p>
					Cookies are small text files that are placed on your device (computer,
					tablet, or phone) when you visit a website. They are widely used to
					make websites work more efficiently, remember your preferences, and
					provide reporting information.
				</p>
			</section>

			<section>
				<h2>2. Types of Cookies We Use</h2>

				<h3>Essential cookies</h3>
				<p>
					These cookies are necessary for the website to function correctly. They
					cannot be disabled without affecting site functionality.
				</p>
				<CookieTable
					rows={[
						[CONSENT_KEY, 'Remembers your cookie choice', 'Persistent (localStorage), or a 1-year cookie if that is full'],
					]}
				/>

				<h3>Analytics cookies</h3>
				<p>
					These cookies help us understand how visitors interact with the website
					by collecting usage data. They are set when you visit, unless you opt out
					through Cookie settings in the footer.
				</p>
				<p>
					While analytics is on, we also record clicks on email links: the link, the page, the time and a random ID.
				</p>
				<CookieTable
					rows={[
						['_ga', 'Google Analytics: distinguishes unique visitors', '2 years'],
						['_ga_*', 'Google Analytics: maintains session state', '2 years'],
						[CLICK_SESSION_KEY, 'Random ID that groups clicks on email links in one tab', 'Until you close the tab (sessionStorage)'],
					]}
				/>
			</section>

			<section>
				<h2>3. Third-Party Cookies</h2>
				<p>
					Some cookies are set by third-party services that appear on our pages.
					We use the following third-party services that may set cookies:
				</p>
				<ul>
					<li>
						<strong>Google Analytics:</strong> for website traffic analysis and
						reporting. See{' '}
						<a
							href="https://policies.google.com/privacy"
							target="_blank"
							rel="noopener noreferrer"
						>
							Google&apos;s Privacy Policy
						</a>
					</li>
				</ul>
			</section>

			<section>
				<h2>4. Managing Cookies</h2>
				<p>You can control and manage cookies in several ways:</p>
				<ul>
					<li>
						<strong>Cookie settings:</strong> you can change your choice at any
						time through Cookie settings in the footer. To opt out of analytics,
						choose &quot;Essential only&quot; there.
					</li>
					<li>
						<strong>Browser settings:</strong> most browsers allow you to view,
						manage, and delete cookies through their settings. Note that
						disabling essential cookies may affect the functionality of the
						website.
					</li>
					<li>
						<strong>Google Analytics opt-out:</strong> you can install the{' '}
						<a
							href="https://tools.google.com/dlpage/gaoptout"
							target="_blank"
							rel="noopener noreferrer"
						>
							Google Analytics opt-out browser add-on
						</a>{' '}
						to prevent your data from being used by Google Analytics.
					</li>
				</ul>
			</section>

			<section>
				<h2>5. Browser Privacy Signals</h2>
				<p>
					If your browser sends a Global Privacy Control (GPC) signal, we treat it as
					opting out of analytics unless you choose &quot;Approve all&quot;.
				</p>
				<p>
					Some browsers offer a &quot;Do Not Track&quot; (DNT) setting. There is currently
					no industry standard for how websites should respond to DNT signals. We
					do not currently respond to DNT signals, but we respect your right to
					manage cookies through the methods described above.
				</p>
			</section>

			<section>
				<h2>6. Changes to This Policy</h2>
				<p>
					We may update this Cookie Policy from time to time. Changes will be
					posted on this page with an updated revision date.
				</p>
			</section>

			<section>
				<h2>7. Contact</h2>
				<p>
					If you have any questions about our use of cookies, please reach out
					through our <a href={localizedPath('/contact', locale)}>contact page</a>.
				</p>
			</section>
		</LegalDocument>
	)
}
