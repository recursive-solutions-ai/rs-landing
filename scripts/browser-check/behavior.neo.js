// Works the site the way a keyboard user does and reports each step as pass or FAIL.
// input: { base: 'http://localhost:5300', only: ['skipLink', ...], width?, path?, save? }
// `path` is the page for moreDetail, sideScroll and sectionLinks; `textSize` (such as 200%) enlarges the text for sideScroll.
// `consent` needs a site built with a made-up analytics ID.
// The form checks submit only on localhost, only with the page's "Nothing is sent" note showing.
const HELPER = 'http://localhost:5399'
const { base } = input
const results = {}
/** Every link in the header menu. Update it with `chrome-links.ts`. */
const MENU = ['Launch', 'Grow', 'Operate', 'All industries', 'Professional services', 'Tax and accounting', 'Financial services', 'Consultants', 'Contractors and trades', 'Entrepreneurs and startups', 'Our work', 'Blog', 'About']
/** Tabs still open, so a check that stops halfway leaves none behind. */
const pages = new Set()

async function open(path, width, stay = false) {
	const page = await browser.open(base + path)
	pages.add(page)
	const tools = {
		page,
		/** Problems on the page as it is now. A tab that slipped to another width is one. */
		layout: async () => {
			const found = await tools.read(() => window.siteCheck.layout())
			return { ok: found.viewport === width && !found.sidewaysScroll && !found.clippedText.length && !found.overlaps.length, ...found }
		},
		read: async (fn, arg) => (await page.evaluateInPage(fn, arg)).value,
		press: (key) => page.press(key),
		focused: () => tools.read(() => window.siteCheck.focusStop()),
		tabTo: async (selector, key = 'Tab') => {
			// How many presses it should take, sent together; then one at a time until focus is there.
			const presses = await tools.read((s) => {
				const stops = [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex="0"]')].filter((el) => !window.siteCheck.foreign(el) && el.tabIndex >= 0 && !el.disabled && window.siteCheck.visible(el))
				return Math.abs(stops.findIndex((el) => el.matches(s)) - stops.indexOf(document.activeElement))
			}, selector)
			await Promise.all(Array.from({ length: presses }, () => page.press(key)))
			for (let i = 0; i < 20; i++) {
				if (await tools.read((s) => Boolean(document.activeElement?.matches(s)), selector)) return true
				await page.press(key)
			}
			return false
		},
		until: async (fn, arg) => {
			for (let i = 0; i < 40; i++) {
				const value = await tools.read(fn, arg)
				if (value) return value
				await sleep(100)
			}
			return null
		},
		axe: () =>
			tools.read(async (helper) => {
				if (!window.axe) await new Promise((ok, no) => Object.assign(document.head.appendChild(document.createElement('script')), { src: `${helper}/axe.min.js`, onload: ok, onerror: () => no(new Error(`could not load ${helper}/axe.min.js`)) }))
				return (await window.siteCheck.scan()).violations
			}, HELPER),
	}
	for (let tries = 0; tools.width !== width; tries++) {
		if (tries === 5) throw new Error(`could not hold ${width}px, the tab is ${tools.width}px wide`)
		await page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width, height: 900, deviceScaleFactor: 1, mobile: false }))
		tools.width = await tools.read(
			async ({ helper, width, stay }) => {
				if (!window.siteCheck) await new Promise((ok, no) => Object.assign(document.head.appendChild(document.createElement('script')), { src: `${helper}/page-checks.js`, onload: ok, onerror: () => no(new Error(`could not load ${helper}/page-checks.js`)) }))
				const wrong = window.siteCheck.wrongPage()
				if (wrong) throw new Error(wrong)
				// Settling scrolls the page and ends at the top.
				if (!stay) await window.siteCheck.settle(width)
				document.documentElement.style.scrollBehavior = 'auto'
				return innerWidth
			},
			{ helper: HELPER, width, stay },
		)
	}
	// The header sets this once its script runs.
	if (!(await tools.until(() => document.documentElement.style.scrollPaddingTop))) throw new Error('the header script never ran')
	return tools
}

/** The contact page with the sample form, only once the page itself says that nothing is sent. */
async function openForm(check) {
	if (!/^http:\/\/localhost:\d+$/.test(base)) throw new Error('the form checks run on localhost only')
	const t = await open('/contact?form-fixture=1', input.width ?? 390)
	const safe = await t.until(() => document.querySelector('main form')?.textContent.includes('Nothing is sent.') && !document.querySelector('main form [type=submit]').disabled)
	if (!safe) throw new Error('the page does not say "Nothing is sent"')
	// The browser lists every request the page makes, whichever way it is sent.
	await t.read(() => void performance.clearResourceTimings())
	return Object.assign(t, {
		errors: () => t.read(() => [...document.querySelectorAll('main form [aria-invalid=true]')].map((el) => [el.name, document.getElementById(el.getAttribute('aria-describedby'))?.textContent])),
		status: () => t.read(() => document.querySelector('main form [role=status]').textContent),
		active: () => t.read(() => document.activeElement.name),
		values: () => t.read(() => ['name', 'email', 'phone', 'company', 'need', 'source', 'message'].map((n) => document.querySelector(`#contact-${n}`).value)),
		submit: async () => {
			await t.tabTo('main form [type=submit]')
			await t.press('Enter')
		},
		fill: async (email) => {
			for (const [name, value] of [['name', 'Sample Person'], ['email', email], ['phone', '555 0100'], ['company', 'Sample Business']]) {
				await t.tabTo(`#contact-${name}`)
				await t.page.insertText(value)
			}
			for (const name of ['need', 'source']) {
				await t.tabTo(`#contact-${name}`)
				await t.press('ArrowDown')
			}
			await t.tabTo('#contact-message')
			await t.page.insertText('Sample answer')
		},
		nothingSent: async () => {
			const sent = (await t.read(() => performance.getEntriesByType('resource').map((entry) => entry.name))).filter((url) => !url.startsWith(HELPER) && !url.startsWith(`${base}/_next/static/`))
			check('no request besides the site\'s own static files', sent.length === 0, sent)
		},
	})
}

const checks = {
	async skipLink(check) {
		const t = await open('/services/launch', input.width ?? 390)
		await t.press('Tab')
		const stop = await t.focused()
		check('first Tab lands on the skip link, visible', /Skip to content/.test(stop?.name) && !stop.covered && !stop.offScreen && stop.ring > 0, stop)
		await t.press('Enter')
		await t.press('Tab')
		check('after Enter, the next Tab is inside the page content', await t.read(() => Boolean(document.activeElement.closest('main'))))
		check('that stop is clear of the header', !(await t.focused())?.underHeader)
		return t
	},

	async dropDowns(check) {
		const t = await open('/', input.width ?? 1440)
		const state = () =>
			t.read(() => [...document.querySelectorAll('#site-nav button[aria-expanded]')].map((b) => [b.textContent.trim(), b.getAttribute('aria-expanded') === 'true' && window.siteCheck.visible(document.getElementById(b.getAttribute('aria-controls')))]))
		const open1 = async () => (await state()).filter(([, isOpen]) => isOpen).map(([name]) => name).join()
		check('reach the Services button by Tab', await t.tabTo('#site-nav button[aria-expanded]'))
		check('focus alone does not open it', (await open1()) === '')
		await t.press('Enter')
		check('Enter opens Services', (await open1()) === 'Services', await state())
		check('axe with it open', (await t.axe()).length === 0, await t.axe())
		await t.press('Tab')
		check('Tab moves into its first link', await t.read(() => document.activeElement.textContent.trim() === 'Launch'))
		check('that link shows its focus', ((await t.focused())?.ring ?? 0) > 0)
		await t.press('Escape')
		check('Escape closes it and returns focus to Services', (await open1()) === '' && (await t.read(() => document.activeElement.textContent.trim())) === 'Services')
		await t.press(' ')
		check('Space opens it', (await open1()) === 'Services')
		await t.press('Tab')
		await t.press('Tab')
		await t.press('Tab')
		await t.press('Tab')
		check('tabbing past its last link reaches Industries and closes Services', (await t.read(() => document.activeElement.textContent.trim())) === 'Industries' && (await open1()) === '', await state())
		await t.press('Enter')
		const links = await t.read(() => [...document.getElementById(document.activeElement.getAttribute('aria-controls')).querySelectorAll('a')].map((a) => a.textContent.trim()))
		check('Industries lists its overview page and the three industries, with the three firms under the first', links.join() === MENU.slice(3, 10).join(), links)
		check('axe with it open', (await t.axe()).length === 0)
		await t.page.clickAt(700, 600)
		check('a click elsewhere closes it', (await open1()) === '')
		return t
	},

	async menuPanel(check) {
		const t = await open('/', input.width ?? 375)
		check('reach the Menu button by Tab', await t.tabTo('#site-menu-button'))
		await t.press('Enter')
		const open1 = () => t.read(() => document.querySelector('#site-menu-button').getAttribute('aria-expanded') === 'true')
		check('Enter opens the panel and moves focus to its first link', (await open1()) && (await t.read(() => document.activeElement === document.querySelector('#site-nav a'))))
		const layout = await t.read(() => {
			const width = document.documentElement.clientWidth
			const links = [...document.querySelectorAll('#site-nav a')].filter((a) => window.siteCheck.visible(a))
			return {
				links: links.map((a) => a.textContent.trim()),
				small: links.filter((a) => a.getBoundingClientRect().height < 24).map((a) => a.textContent.trim()),
				sideways: document.documentElement.scrollWidth - width,
				pastEdge: links.filter((a) => a.getBoundingClientRect().right > width).length,
			}
		})
		check('every link shows, none is under 24px tall, nothing scrolls sideways', layout.links.join() === MENU.join() && !layout.small.length && layout.sideways <= 0 && !layout.pastEdge, layout)
		check('axe with it open', (await t.axe()).length === 0, await t.axe())
		const hidden = []
		for (let i = 0; i < layout.links.length - 1; i++) {
			await t.press('Tab')
			const stop = await t.focused()
			if (!stop || stop.covered || stop.offScreen || !stop.ring) hidden.push(stop)
		}
		check('focus is visible on every link of the panel', hidden.length === 0, hidden)
		await t.press('Escape')
		check('Escape closes it and returns focus to Menu', !(await open1()) && (await t.read(() => document.activeElement.id)) === 'site-menu-button')
		await t.press(' ')
		check('Space opens it', await open1())
		await t.tabTo('main a')
		check('tabbing into the page closes it', !(await open1()))
		// On a screen shorter than the panel, the end of the panel must still be reachable.
		await t.page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width: t.width, height: 400, deviceScaleFactor: 1, mobile: false }))
		await t.read(() => scrollTo(0, 0))
		await t.read(() => document.querySelector('#site-menu-button').focus())
		await t.press('Enter')
		const short = []
		for (let i = 0; i < layout.links.length; i++) {
			const stop = await t.focused()
			if (!stop || stop.covered || stop.offScreen) short.push(stop)
			await t.press('Tab')
		}
		check('on a 400px tall screen every link of the panel scrolls into view', short.length === 0, short)
		return t
	},

	async dayTabs(check) {
		const t = await open('/', input.width ?? 390)
		const day = () => t.read(() => ({ pressed: [...document.querySelectorAll('[aria-controls="home-day-panel"]')].filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.textContent.trim()).join(), panel: document.querySelector('#home-day-panel').textContent }))
		check('Professional services is chosen first', (await day()).pressed === 'Professional services')
		check('reach the choices by Tab', await t.tabTo('[aria-controls="home-day-panel"]'))
		await t.press('Tab')
		await t.press('Enter')
		let now = await day()
		check('Enter shows Contractors and trades, focus stays', now.pressed === 'Contractors and trades' && !now.panel.includes('Receive a referral') && (await t.read(() => document.activeElement.textContent.trim())) === 'Contractors and trades', now)
		check('axe on it', (await t.axe()).length === 0)
		await t.press('Tab')
		await t.press(' ')
		now = await day()
		check('Space shows Entrepreneurs and startups', now.pressed === 'Entrepreneurs and startups' && now.panel.includes('Confirm a booking'), now)
		check('focus is visible on the choice', ((await t.focused())?.ring ?? 0) > 0 && !(await t.focused()).covered)
		check('axe on it', (await t.axe()).length === 0)
		const layout = await t.layout()
		check('on it: no sideways scroll, clipped or overlapping text', layout.ok, layout)
		return t
	},

	async moreDetail(check) {
		const t = await open(input.path ?? '/use-cases/my-little-paris', input.width ?? 390)
		const count = await t.read(() => document.querySelectorAll('main details').length)
		check('reach the first "more detail" by Tab', await t.tabTo('summary'))
		await t.press('Enter')
		check('Enter opens it', await t.read(() => document.activeElement.parentElement.open))
		await t.press(' ')
		check('Space closes it', await t.read(() => !document.activeElement.parentElement.open))
		await t.read(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)))
		const layout = await t.layout()
		check(`with all ${count} open: no sideways scroll, clipped or overlapping text`, count > 0 && layout.ok, layout)
		check('axe with all open', (await t.axe()).length === 0, await t.axe())
		return t
	},

	async sideScroll(check) {
		const t = await open(input.path ?? '/cookies', input.width ?? 320)
		// Large text, as set in the browser, makes a table that fits scroll too.
		if (input.textSize) await t.read((size) => void (document.documentElement.style.fontSize = size), input.textSize)
		const count = await t.until(() => document.querySelectorAll('main [tabindex="0"]').length)
		check(`something scrolls sideways (${count})`, count > 0)
		for (let i = 0; i < count; i++) {
			const name = await t.read((i) => {
				document.querySelectorAll('[data-check]').forEach((el) => el.removeAttribute('data-check'))
				const el = document.querySelectorAll('main [tabindex="0"]')[i]
				el.dataset.check = ''
				return `${el.tagName.toLowerCase()} ${el.getAttribute('aria-label') ?? ''}`
			}, i)
			check(`${i + 1}, ${name}: reached by Tab`, await t.tabTo('[data-check]'))
			const stop = await t.focused()
			check(`${i + 1}: shows its focus`, stop?.ring > 0 && !stop.covered && !stop.underHeader, stop)
			for (let n = 0; n < 6; n++) await t.press('ArrowRight')
			check(`${i + 1}: the arrow keys scroll it`, await t.until(() => document.activeElement.scrollLeft > 0))
		}
		return t
	},

	async logo(check) {
		const t = await open('/', input.width ?? 1440)
		await t.read(() => scrollTo(0, 3000))
		const logo = await t.read(() => {
			const box = document.querySelector('#site-header a[href="/"]').getBoundingClientRect()
			return { x: box.left + box.width / 2, y: box.top + box.height / 2, from: scrollY }
		})
		await t.page.clickAt(logo.x, logo.y)
		check(`logo click partway down the homepage (${logo.from}px) returns to the top`, logo.from > 1000 && (await t.until(() => scrollY === 0)))
		return t
	},

	async contactAnchor(check) {
		const t = await open('/#contact', input.width ?? 1440, true)
		// Phone pages settle as images load, so ask again rather than once.
		const landed = await t.until(() => {
			const top = document.getElementById('contact')?.getBoundingClientRect().top
			return top >= document.querySelector('#site-header').getBoundingClientRect().bottom - 2 && top < innerHeight / 2
		})
		check('/#contact lands on the closing section, below the header', landed, await t.read(() => ({ top: document.getElementById('contact')?.getBoundingClientRect().top, y: scrollY })))
		return t
	},

	async sectionLinks(check) {
		const path = input.path ?? '/use-cases/roadmap-tax'
		const s = await open(path, input.width ?? 1440)
		const ids = await s.read(() => [...new Set([...document.querySelectorAll('main a[href^="#"]')].map((a) => a.hash.slice(1)))])
		const wrong = []
		for (const id of ids) {
			await s.read((id) => document.querySelector(`main a[href="#${id}"]`).focus(), id)
			await s.press('Enter')
			const ok = await s.until((id) => {
				const el = document.getElementById(id)
				const top = el.getBoundingClientRect().top
				const bottom = document.documentElement.scrollHeight - innerHeight - scrollY < 2
				return top >= document.querySelector('#site-header').getBoundingClientRect().bottom - 2 && (top < innerHeight / 2 || bottom)
			}, id)
			if (!ok) wrong.push([id, await s.read((id) => document.getElementById(id).getBoundingClientRect().top, id)])
		}
		check(`the ${ids.length} section links on ${path} land below the header`, ids.length > 3 && wrong.length === 0, wrong)
		return s
	},

	async formErrors(check) {
		const t = await openForm(check)
		await t.tabTo('#contact-name')
		await t.submit()
		await t.until(() => Boolean(document.querySelector('[aria-invalid=true]')))
		const now = await t.errors()
		check('empty: each required field gets its own message, optional ones none', now.map(([name]) => name).join() === 'name,email,company,need,source' && now.every(([, text]) => text), now)
		const place = await t.focused()
		check('empty: focus goes to the first field with an error, in view and clear of the header', (await t.active()) === 'name' && !place.covered && !place.offScreen && !place.underHeader && place.ring > 0, place)
		const layout = await t.layout()
		check('errors: no sideways scroll, clipped or overlapping text', layout.ok, layout)
		const violations = await t.axe()
		check('errors: axe', violations.length === 0, violations)
		await t.nothingSent()
		return t
	},

	async formSending(check) {
		const t = await openForm(check)
		await t.fill('not-an-email')
		await t.submit()
		await t.until(() => document.querySelectorAll('[aria-invalid=true]').length === 1)
		const now = await t.errors()
		check('bad email: one error, focus on Email', now.length === 1 && now[0][0] === 'email' && (await t.active()) === 'email', now)

		await t.read(() => document.querySelector('#contact-email').select())
		await t.page.insertText('sample@fail.test')
		const before = await t.values()
		await t.submit()
		await t.until(() => document.querySelector('main form [role=status]').textContent)
		check('failure: the message says so and gives the email address', /couldn’t send this\. Your answers are still here.*team@recursive-solutions\.com/.test(await t.status()), await t.status())
		check('failure: every answer is kept', before.every(Boolean) && (await t.values()).join('|') === before.join('|'), await t.values())
		check('failure: axe', (await t.axe()).length === 0)

		await t.tabTo('#contact-email', 'Shift+Tab')
		await t.read(() => document.querySelector('#contact-email').select())
		await t.page.insertText('sample@example.com')
		await t.submit()
		await t.until(() => /Thanks/.test(document.querySelector('main form [role=status]').textContent))
		check('success: the thank-you line, and the note that nothing was sent', /Thanks\. Our team will read this and reply within one business day\..*Nothing was sent\./.test(await t.status()), await t.status())
		check('success: the form is empty again', (await t.values()).every((value) => !value), await t.values())
		check('success: axe', (await t.axe()).length === 0)
		await t.nothingSent()
		return t
	},

	// Needs a site built with a made-up analytics ID, such as G-TEST. Every page is opened with no "Approve all" saved,
	// then told to refuse all addresses outside this machine before anything is approved, so nothing reaches Google.
	// Email clicks are counted and answered in the page, so none reaches the database.
	async consent(check) {
		if (!/^http:\/\/localhost:\d+$/.test(base)) throw new Error('the consent check runs on localhost only')
		/** Prepares the page just loaded. Returns whether it refuses an outside address. */
		const prepare = async () => {
			for (let i = 0; i < 50 && !document.documentElement.style.scrollPaddingTop; i++) await new Promise((ok) => setTimeout(ok, 100))
			const send = window.fetch
			window.consentCheck = { clicks: [] }
			window.fetch = (address, options) => {
				if (!String(address?.url ?? address).includes('/contact-click')) return send(address, options)
				window.consentCheck.clicks.push(JSON.parse(options.body))
				return Promise.resolve(new Response('{}', { headers: { 'Content-Type': 'application/json' } }))
			}
			// The site's own listener has run by now; this only keeps a mail program from opening.
			addEventListener('click', (event) => event.target.closest?.('a[href^="mailto:"]') && event.preventDefault())
			document.querySelector('main').dataset.consentCheck = 'same'
			const refused = new Promise((ok) => (addEventListener('securitypolicyviolation', () => ok(true), { once: true }), setTimeout(() => ok(false), 1000)))
			const local = "'self' 'unsafe-inline' 'unsafe-eval' data: http://localhost:5399"
			document.head.append(Object.assign(document.createElement('meta'), { httpEquiv: 'Content-Security-Policy', content: `default-src ${local}` }))
			// Port 1 on this machine: even a page that does not refuse it sends nothing out.
			send('http://localhost:1/').catch(() => {})
			return refused
		}
		const tab = async (path) => {
			const page = await browser.open(`${base}/robots.txt`)
			pages.add(page)
			// The browser tool hands back a null as undefined.
			const t = { page, read: async (fn, arg) => (await page.evaluateInPage(fn, arg)).value ?? null }
			t.go = async (to) => {
				if (!(await t.read(() => localStorage.getItem('cookie-consent') === 'essential' || (localStorage.getItem('cookie-consent') === null && document.cookie.split('; ').includes('cookie-consent=essential'))))) throw new Error('analytics is on by default, so the next page would contact Google')
				await page.goto(base + to)
				if (!(await t.read(prepare))) throw new Error('the page does not refuse outside addresses')
			}
			t.state = () =>
				t.read(async () => {
					await new Promise((ok) => setTimeout(ok, 300))
					const queued = [...(window.dataLayer ?? [])].map((entry) => [...entry])
					return {
						bar: Boolean(document.querySelector('#cookie-consent')),
						settings: Boolean(document.querySelector('#cookie-settings')),
						script: Boolean(document.querySelector('script[src*="googletagmanager"]')),
						off: Object.entries(window).some(([key, value]) => key.startsWith('ga-disable-') && value === true),
						views: queued.filter(([kind, name]) => kind === 'event' && name === 'contact_view').length,
						cookies: document.cookie.split('; ').filter((cookie) => cookie.startsWith('_ga')).length,
						clicks: window.consentCheck?.clicks.length,
						session: Boolean(sessionStorage.getItem('rs_contact_session')),
						samePage: document.querySelector('main').dataset.consentCheck === 'same',
					}
				})
			/** A real key press on the footer's email link. */
			t.email = async () => {
				await t.read(() => document.querySelector('footer a[href^="mailto:"]').focus())
				await page.press('Enter')
				return t.state()
			}
			t.choose = async (label) => {
				if (!(await t.read(() => document.querySelector('#cookie-consent')?.textContent.includes('Approve all') ?? false))) await t.read(() => document.querySelector('#cookie-settings').click())
				await t.read((label) => [...document.querySelectorAll('#cookie-consent button')].find((button) => button.textContent === label).focus(), label)
				await page.press('Enter')
				return t.state()
			}
			return Object.assign(t, { start: () => t.go(path) })
		}

		const t = await tab('/contact')
		const saved = await t.read(() => localStorage.getItem('cookie-consent'))
		try {
			await t.read(() => {
				localStorage.setItem('cookie-consent', 'essential')
				document.cookie = '_ga=left-over; path=/'
			})
			await t.start()
			const other = await tab('/about')
			await other.start()

			let now = await t.email()
			check('opted out: no bar, Cookie settings shows', !now.bar && now.settings, now)
			check('opted out: no Google script or contact_view, and an old _ga cookie is deleted', !now.script && now.off && !now.views && !now.cookies, now)
			check('opted out: an email click is not recorded and makes no ID', !now.clicks && !now.session, now)

			// A first visit, reached without a page load so that outside addresses are already refused.
			await t.read(() => {
				localStorage.removeItem('cookie-consent')
				dispatchEvent(new StorageEvent('storage', { key: 'cookie-consent' }))
			})
			now = await t.state()
			check('first visit: the notice shows, Google\'s script is asked for and contact_view is queued once', now.bar && now.script && !now.off && now.views === 1, now)
			check('first visit: the notice has one button, the X', (await t.read(() => [...document.querySelectorAll('#cookie-consent button')].map((button) => button.ariaLabel).join())) === 'Close cookie notice')
			await t.read(() => document.querySelector('#cookie-consent button').focus())
			await t.page.press('Enter')
			now = await t.state()
			check('X: the notice closes and analytics stays on', !now.bar && now.script && !now.off && (await t.read(() => localStorage.getItem('cookie-consent'))) === 'dismissed', now)
			check('X: nothing is recorded before a click', !now.clicks && !now.session, now)
			now = await t.email()
			const click = await t.read(() => ({ ...window.consentCheck.clicks[0], kept: sessionStorage.getItem('rs_contact_session') }))
			check('X: an email click is recorded once, with the ID kept in this tab', now.clicks === 1 && click.kept && click.kind === 'email' && click.pagePath === '/contact' && click.sessionId === click.kept, click)

			await t.read(() => void (document.cookie = '_ga=set-by-google; path=/'))
			now = await t.choose('Essential only')
			check('withdrawing: Google is switched off, its cookies and the click ID are gone', now.off && !now.cookies && !now.session, now)
			now = await t.email()
			check('withdrawing: an email click is no longer recorded', now.clicks === 1 && !now.session, now)

			await t.choose('Approve all')
			now = await t.email()
			check('approving again: clicks are recorded again, contact_view is not repeated', now.clicks === 2 && now.session && now.views === 1, now)

			now = await other.email()
			check('second tab: the approval applies there, and its email click is recorded', now.clicks === 1 && now.session && !now.off, now)
			await other.choose('Essential only')
			now = await t.state()
			check('withdrawn in the second tab: Google is switched off and the click ID is gone here too', now.off && !now.session, now)
			now = await t.email()
			check('withdrawn in the second tab: an email click here is not recorded', now.clicks === 2 && !now.session, now)
			await other.choose('Approve all')
			now = await t.email()
			check('approved in the second tab: an email click here is recorded', now.clicks === 3 && now.session, now)
			check('through all of it the page was never reloaded or rebuilt', now.samePage, now)

			await t.read(() => {
				Storage.prototype.setItem = () => {
					throw new Error('QuotaExceededError')
				}
			})
			now = await t.choose('Essential only')
			check('withdrawing while storage is full: off, and the old "all" is not kept', now.off && !now.session && (await t.read(() => localStorage.getItem('cookie-consent'))) === null, now)
			await t.go('/contact')
			now = await t.email()
			check('then the next page is still opted out and records nothing', !now.bar && now.off && !now.script && !now.clicks && !now.session, now)
		} finally {
			await t.read((saved) => {
				document.cookie = 'cookie-consent=; path=/; max-age=0'
				if (saved === null) localStorage.removeItem('cookie-consent')
				else localStorage.setItem('cookie-consent', saved)
			}, saved)
		}
		return t
	},

	async redirects(check) {
		const moves = [
			['/lucy?utm_source=x&a=1', '/services/grow?utm_source=x&a=1'],
			['/lucy-v2', '/services/grow'],
			['/how-lucy-works?ref=post', '/services/grow?ref=post'],
			['/free-seo-geo-review?utm_campaign=y', '/contact?utm_campaign=y'],
			['/en/about', '/about'],
			['/en/lucy', '/services/grow'],
		]
		const gone = ['/coming-soon', '/referral-review', '/estimate-follow-up']
		const page = await browser.open(`${base}/robots.txt`)
		pages.add(page)
		for (const [from, to] of moves) {
			const { status } = await page.goto(base + from)
			const at = (await page.evaluateInPage(() => location.pathname + location.search)).value
			check(`${from} opens ${to}`, status === 200 && at === to, { status, at })
		}
		for (const path of gone) {
			const { status } = await page.goto(base + path)
			const text = (await page.evaluateInPage(() => document.querySelector('h1')?.textContent)).value
			check(`${path} is the not-found page`, status === 404 && /doesn’t exist/.test(text), { status, text })
		}
		return { page }
	},

	// The browser will not turn scripts off, so the page is loaded in a frame that may not run them.
	async noScripts(check) {
		const page = await browser.open(`${base}/robots.txt`)
		pages.add(page)
		for (const width of input.widths ?? [320, 390, 768, 1440]) {
			await page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width: width + 40, height: 900, deviceScaleFactor: 1, mobile: false }))
			const seen = (
				await page.evaluateInPage(async (width) => {
					document.body.innerHTML = ''
					const frame = document.createElement('iframe')
					frame.setAttribute('sandbox', 'allow-same-origin')
					frame.style.cssText = `width:${width}px;height:900px;border:0`
					frame.src = '/'
					await new Promise((ok) => ((frame.onload = ok), document.body.append(frame)))
					await new Promise((ok) => setTimeout(ok, 500))
					const doc = frame.contentDocument
					const shown = (el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: true })
					const links = [...doc.querySelectorAll('#site-nav a')].filter(shown)
					const boxes = links.map((a) => a.getBoundingClientRect())
					return {
						viewport: doc.defaultView.innerWidth,
						links: links.map((a) => a.textContent.trim()),
						pastEdge: boxes.filter((b) => b.right > doc.documentElement.clientWidth + 1 || b.left < 0).length,
						overlaps: boxes.filter((b, i) => boxes.some((c, j) => j > i && b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 1 && c.top < b.bottom - 1)).length,
						deadButtons: [...doc.querySelectorAll('#site-header button, [aria-controls="home-day-panel"]')].filter(shown).length,
						sideways: doc.documentElement.scrollWidth - doc.documentElement.clientWidth,
						headerPosition: doc.defaultView.getComputedStyle(doc.querySelector('#site-header')).position,
						headerCoversPage: doc.querySelector('#site-header').getBoundingClientRect().bottom > doc.querySelector('main').getBoundingClientRect().top + 1,
						dayExamples: ['Receive a referral', 'Confirm a booking'].every((text) => doc.querySelector('#home-day-panel').textContent.includes(text)),
					}
				}, width)
			).value
			check(`${width}: every link shows, no dead buttons, nothing overlaps or scrolls sideways`, seen.viewport === width && seen.links.join() === MENU.join() && !seen.pastEdge && !seen.overlaps && !seen.deadButtons && seen.sideways <= 0 && !seen.headerCoversPage && seen.dayExamples, seen)
		}
		return { page }
	},
}

for (const name of input.only) {
	const steps = (results[name] = [])
	const check = (what, ok, detail) => steps.push(ok ? `pass  ${what}` : `FAIL  ${what} ${JSON.stringify(detail ?? null).slice(0, 700)}`)
	try {
		const last = await checks[name](check)
		if (last.width) steps.unshift(`at ${last.width}px${input.path ? ` on ${input.path}` : ''}`)
	} catch (error) {
		steps.push(`FAIL  stopped: ${error.message ?? error}`)
	}
	if (input.save) {
		// From a page of its own only if the check has none left.
		const page = [...pages].at(-1) ?? (await browser.open(`${base}/robots.txt`))
		pages.add(page)
		const file = `${input.save}-${name}${input.path ? `-${input.path.replace(/[^a-z0-9]+/gi, '-').replace(/^-/, '')}` : ''}${input.width ? `-${input.width}` : ''}.json`
		await page.evaluateInPage(({ to, data }) => fetch(to, { method: 'POST', body: data }).then(() => 1), { to: `${HELPER}/${file}`, data: JSON.stringify(steps, null, 1) }).catch((error) => steps.push(`FAIL  not saved: ${error.message ?? error}`))
	}
	for (const page of pages) await page.close().catch(() => {})
	pages.clear()
}
return results
