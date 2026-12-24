// Tabs through each page and back again with real key presses, and checks every stop.
// input: { urls, widths, height: 900, save: 'keyboard', status: 200 }
const HELPER = 'http://localhost:5399'
const slug = (url) => url.replace(/^https?:\/\/[^/]+/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'
return Promise.all(
	input.urls.map(async (url) => {
		const page = await browser.open(url)
		const read = async (fn, arg) => (await page.evaluateInPage(fn, arg)).value
		const results = []
		try {
			for (const width of input.widths) {
				let held = false
				for (let tries = 0; !held && tries < 5; tries++) {
					await page.cdp('Emulation.setDeviceMetricsOverride', JSON.stringify({ width, height: input.height ?? 900, deviceScaleFactor: 1, mobile: false }))
					held = await read(
						async ({ helper, width, status }) => {
							if (!window.siteCheck) await new Promise((ok, no) => Object.assign(document.head.appendChild(document.createElement('script')), { src: `${helper}/page-checks.js`, onload: ok, onerror: () => no(new Error(`could not load ${helper}/page-checks.js`)) }))
							const wrong = window.siteCheck.wrongPage(status)
							if (wrong) throw new Error(wrong)
							await window.siteCheck.settle(width)
							document.activeElement?.blur()
							// Start from the top of the page, as after loading it.
							getSelection().removeAllRanges()
							document.body.tabIndex = -1
							document.body.focus({ preventScroll: true })
							document.body.removeAttribute('tabindex')
							scrollTo(0, 0)
							return innerWidth === width
						},
						{ helper: HELPER, width, status: input.status },
					)
				}
				if (!held) throw new Error(`could not hold ${width}px`)
				const expected = await read(() => {
					document.documentElement.style.scrollBehavior = 'auto'
					// Each key press first records where the one before it left focus, so the presses need not wait for each other.
					window.focusStops = []
					window.focusRecorder ??= document.addEventListener('keydown', (event) => (event.key === 'Tab' ? window.focusStops.push(window.siteCheck.focusStop()) : null), true) ?? true
					return [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex="0"]')].filter((el) => !window.siteCheck.foreign(el) && el.tabIndex >= 0 && !el.disabled && window.siteCheck.visible(el)).length
				})
				const walk = async (key) => {
					// Spare presses: a page with more stops than expected must not be cut short.
					await Promise.all(Array.from({ length: expected + 6 }, () => page.press(key)))
					const stops = (await read(() => window.focusStops.splice(0))).slice(1).filter((stop) => stop !== 'foreign')
					const end = stops.indexOf(null)
					return end < 0 ? stops : stops.slice(0, end)
				}
				const forward = await walk('Tab')
				await read(() => {
					const stops = [...document.querySelectorAll('a[href],button')].filter((el) => !window.siteCheck.foreign(el) && window.siteCheck.visible(el))
					stops.at(-1).focus()
				})
				const back = await walk('Shift+Tab')
				results.push({ width, held: (await read(() => innerWidth)) === width, expected, forward, back })
			}
			await read(({ to, data }) => fetch(to, { method: 'POST', body: data }).then(() => 1), { to: `${HELPER}/${input.save ?? 'keyboard'}-${slug(url)}.json`, data: JSON.stringify(results, null, 1) })
		} catch (error) {
			return `${url} ERROR ${error.message ?? error}`
		} finally {
			await page.close()
		}
		return `${url} | ${results
			.map((r) => {
				const all = [...r.forward, ...r.back]
				const bad = (test) => [...new Set(all.filter(test).map((stop) => stop.name))]
				const problems = Object.entries({
					noRing: bad((stop) => !stop.ring),
					faintRing: bad((stop) => stop.ringContrast < 3),
					offScreen: bad((stop) => stop.offScreen),
					covered: bad((stop) => stop.covered),
					underHeader: bad((stop) => stop.underHeader),
				}).filter(([, names]) => names.length > 0)
				if (r.forward.map((s) => s.name).slice(0, -1).join('\n') !== [...r.back].reverse().map((s) => s.name).join('\n')) problems.push(['backDiffers', [`${r.forward.length} forward, ${r.back.length} back`]])
				// Every control must be reached, both ways. The walk back starts on the last one, so it records one fewer.
				if (r.expected === 0 || r.forward.length !== r.expected || r.back.length !== r.expected - 1) problems.push(['count', [`${r.expected} controls, ${r.forward.length} reached forward, ${r.back.length} back`]])
				if (!r.held) problems.push(['width', ['slipped during the walk']])
				return `${r.width}: ${r.forward.length} of ${r.expected} stops, ring ${Math.min(...all.map((s) => s.ringContrast))}+ ${problems.length ? JSON.stringify(Object.fromEntries(problems)) : 'ok'}`
			})
			.join(' | ')}`
	}),
)
