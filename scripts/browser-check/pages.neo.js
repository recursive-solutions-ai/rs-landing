// Layout and axe at each width, for each address in `input.urls`.
// input: { urls, widths: [320, 390, 768, 1440], phone: false, axe: true, shots: [390, 1440], save: 'name' }
// `status` is the answer every address must give, 200 unless set.
// `phone: true` uses a phone's overlay scrollbar instead of the 15px desktop one.
const HELPER = 'http://localhost:5399'
return Promise.all(
	input.urls.map(async (url) => {
		const page = await browser.open(url)
		const results = []
		try {
			await page.cdp('Network.enable', '{}').catch(() => {})
			for (const width of input.widths) {
				let value
				// A background tab sometimes slips back to its previous width, so a result only counts if the width held.
				for (let tries = 0; value?.viewport !== width; tries++) {
					if (tries === 5) throw new Error(`could not hold ${width}px`)
					await page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width, height: 900, deviceScaleFactor: 1, mobile: Boolean(input.phone) }))
					;({ value } = await page.evaluateInPage(
						async ({ helper, axe, width, status }) => {
							const load = (src) => new Promise((ok, no) => Object.assign(document.head.appendChild(document.createElement('script')), { src, onload: ok, onerror: () => no(new Error(`could not load ${src}`)) }))
							if (!window.siteCheck) await load(`${helper}/page-checks.js`)
							if (axe && !window.axe) await load(`${helper}/axe.min.js`)
							const hydrated = await window.siteCheck.settle(width)
							const found = { hydrated, wrongPage: window.siteCheck.wrongPage(status), ...window.siteCheck.about(), ...window.siteCheck.layout(), axe: axe && hydrated !== null ? await window.siteCheck.scan() : null }
							return innerWidth === width ? found : { viewport: innerWidth }
						},
						{ helper: HELPER, axe: input.axe !== false, width, status: input.status },
					))
				}
				results.push({ asked: width, ...value })
				if (input.shots?.includes(width)) {
					// Make the tab as tall as the page, so one ordinary screenshot holds all of it.
					let size = { height: 900 }
					for (let tries = 0; tries < 5 && (tries === 0 || size.inner !== width || size.height !== size.full); tries++) {
						await page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width, height: size.full ?? 900, deviceScaleFactor: 1, mobile: Boolean(input.phone) }))
						size = (await page.evaluateInPage(() => new Promise((ok) => setTimeout(() => ok({ inner: innerWidth, height: innerHeight, full: document.documentElement.scrollHeight }), 400)))).value
					}
					const shot = await page.cdp('Page.captureScreenshot', JSON.stringify({ format: 'jpeg', quality: 70 }))
					const name = `${(url.replace(/^https?:\/\/[^/]+/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home')}-${width}.jpg`
					await page.evaluateInPage(({ to, data }) => fetch(to, { method: 'POST', body: data }).then(() => 1), { to: `${HELPER}/${name}`, data: shot.data })
				}
			}
			const file = `${input.save}-${url.replace(/^https?:\/\/[^/]+/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'}.json`
			await page.evaluateInPage(({ to, data }) => fetch(to, { method: 'POST', body: data }).then(() => 1), { to: `${HELPER}/${file}`, data: JSON.stringify(results, null, 1) })
		} catch (error) {
			return { url, error: String(error.message ?? error) }
		} finally {
			await page.close()
		}
		// Short answer: problems only. The full result is in the saved file.
		const problems = results.flatMap((r) => {
			const found = Object.fromEntries(['pastEdge', 'clippedText', 'overlaps', 'brokenImages', 'smallTargets', 'skippedHeading'].filter((key) => r[key].length > 0).map((key) => [key, r[key].slice(0, 6)]))
			if (r.sidewaysScroll) found.sidewaysScroll = `${r.scrollWidth}px in ${r.width}px`
			if (r.wrongPage) found.wrongPage = r.wrongPage
			if (r.headerOneRow === false) found.header = `not one row, ${r.headerHeight}px ${r.headerWrapped.join()}`
			if (!r.hydrated) found.script = 'the header script never ran'
			if (r.h1 !== 1) found.h1 = r.h1
			if (r.axe?.violations.length) found.axe = r.axe.violations.map((v) => `${v.id} x${v.count} ${v.nodes[0].target}`)
			return Object.keys(found).length > 0 ? [{ width: r.asked, ...found }] : []
		})
		const each = (read) => results.map(read).join(' ')
		return `${url} | widths ${each((r) => `${r.viewport}/${r.width}`)} | header ${each((r) => r.headerHeight)} | logo ${each((r) => r.logoWidth)} | axe ${each((r) => r.axe?.violations.length ?? 'off')} (unsure ${each((r) => r.axe?.incomplete.map((v) => `${v.id}x${v.count}`).join(',') || 0)}) | ${problems.length ? JSON.stringify(problems) : 'no problems'}`
	}),
)
