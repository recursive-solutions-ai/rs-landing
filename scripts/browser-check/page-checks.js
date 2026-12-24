/**
 * Runs inside the page being checked and adds `window.siteCheck`. It only reads
 * the page (and scrolls it), so it never submits or changes anything.
 */
;(() => {
	/** Added by the dev server and by the browser, not by the site. */
	const FOREIGN = ['nextjs-portal', 'browseros-neo-takeover', 'browseros-agent-overlay']
	const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
	const foreign = (el) => Boolean(el.closest(FOREIGN.join(',')))
	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

	function describe(el) {
		const id = el.id ? `#${el.id}` : ''
		const text = (el.textContent || el.getAttribute('alt') || '').trim().replace(/\s+/g, ' ').slice(0, 50)
		return `${el.tagName.toLowerCase()}${id} "${text}"`
	}

	function visible(el) {
		return el.checkVisibility({ visibilityProperty: true, opacityProperty: true })
	}

	/** Inside something that scrolls sideways, or hidden on purpose: the skip link until it has focus, the spam field. */
	function excused(el) {
		for (let at = el; at && at !== document.body; at = at.parentElement) {
			if (at.offsetWidth === 1 && at.offsetHeight === 1) return true
			if (at.getAttribute('aria-hidden') === 'true' && at.querySelector('input')) return true
			if (['auto', 'scroll'].includes(getComputedStyle(at).overflowX) && at.scrollWidth > at.clientWidth) return true
		}
		return false
	}

	/** Every visible piece of text with the rectangle of each of its lines. */
	function textLines() {
		const lines = []
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
		while (walker.nextNode()) {
			const node = walker.currentNode
			const el = node.parentElement
			if (!node.data.trim() || !el || /^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(el.tagName) || foreign(el) || !visible(el) || excused(el)) continue
			const range = document.createRange()
			range.selectNodeContents(node)
			let block = el
			while (getComputedStyle(block).display.startsWith('inline') && block.parentElement) block = block.parentElement
			for (const r of range.getClientRects()) {
				// The glyph box is taller than the letters: trim it, so tight headings do not count as touching.
				const trim = r.height * 0.2
				if (r.width > 1) lines.push({ el, block, left: r.left, right: r.right, top: r.top + trim, bottom: r.bottom - trim })
			}
		}
		return lines
	}

	function layout() {
		const root = document.documentElement
		const width = root.clientWidth
		const lines = textLines()
		const all = [...document.body.querySelectorAll('*')].filter((el) => !foreign(el) && visible(el))

		const pastEdge = all
			.filter((el) => {
				const r = el.getBoundingClientRect()
				return r.width > 0 && (r.right > width + 0.5 || r.left < -0.5) && !excused(el)
			})
			.map(describe)

		const clippedText = []
		for (const line of lines) {
			for (let at = line.el; at && at !== document.body; at = at.parentElement) {
				const style = getComputedStyle(at)
				if (style.display === 'inline') continue
				const box = at.getBoundingClientRect()
				const hides = /hidden|clip/.test(style.overflowX + style.overflowY)
				const spills = at === line.block && (line.right > box.right + 1 || line.left < box.left - 1)
				const cut = hides && (line.left < box.left - 1 || line.right > box.right + 1 || line.bottom > box.bottom + 1 || line.top < box.top - 1)
				if (spills || cut) {
					clippedText.push(`${describe(line.el)} ${cut ? 'cut off by' : 'wider than'} ${describe(at)}`)
					break
				}
			}
		}

		const header = document.querySelector('#site-header')
		// The header and the cookie bar stay put while the page scrolls under them.
		const layer = (el) => el.closest('#site-header, #cookie-consent')
		const overlaps = []
		for (let i = 0; i < lines.length; i++) {
			for (let j = i + 1; j < lines.length; j++) {
				const a = lines[i]
				const b = lines[j]
				if (a.block === b.block || layer(a.el) !== layer(b.el)) continue
				const x = Math.min(a.right, b.right) - Math.max(a.left, b.left)
				const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
				if (x > 1 && y > 1) overlaps.push(`${describe(a.el)} over ${describe(b.el)}`)
			}
		}

		const bar = header ? [...header.lastElementChild.children].filter(visible).map((el) => el.getBoundingClientRect()) : []
		const middles = bar.map((r) => r.top + r.height / 2)
		const sorted = [...bar].sort((a, b) => a.left - b.left)
		// Two lines of a menu item fit the bar and keep its middle in place, so count the lines themselves.
		const wrapped = [...(header?.querySelectorAll('#site-nav > ul > li > :is(a, button), a, #site-menu-button') ?? [])]
			.filter((el) => visible(el) && !el.closest('#site-nav ul ul') && !(el.closest('#site-nav') && getComputedStyle(el.closest('#site-nav')).position === 'absolute'))
			.filter((el) => {
				const range = document.createRange()
				// The words only: the drop-down chevron has a box of its own.
				range.selectNodeContents([...el.childNodes].find((node) => node.nodeType === Node.TEXT_NODE) ?? el)
				return new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top / 4))).size > 1
			})
			.map(describe)
		return {
			viewport: innerWidth,
			width,
			scrollWidth: root.scrollWidth,
			sidewaysScroll: root.scrollWidth > width,
			headerHeight: header?.offsetHeight ?? null,
			headerWrapped: wrapped,
			headerOneRow: header ? wrapped.length === 0 && Math.max(...middles) - Math.min(...middles) < 3 && !sorted.some((r, i) => i > 0 && r.left < sorted[i - 1].right) : null,
			logoWidth: Math.round(header?.querySelector('img')?.getBoundingClientRect().width ?? 0),
			pastEdge: [...new Set(pastEdge)],
			clippedText: [...new Set(clippedText)],
			overlaps: [...new Set(overlaps)],
			brokenImages: [...document.images].filter((img) => !foreign(img) && visible(img) && (!img.complete || img.naturalWidth === 0)).map((img) => img.currentSrc || img.src),
			smallTargets: [...document.querySelectorAll('a,button,input,select,textarea,summary')]
				.filter((el) => !foreign(el) && visible(el) && !excused(el) && !el.closest('p,figcaption,.prose'))
				.filter((el) => el.getBoundingClientRect().height < 24 || el.getBoundingClientRect().width < 24)
				.map(describe),
		}
	}

	const status = () => performance.getEntriesByType('navigation')[0]?.responseStatus ?? null
	/** Why this is not the page that was asked for, or null. The not-found and error pages look like any healthy page. */
	function wrongPage(expected = 200) {
		if (status() !== expected) return `status ${status()}, expected ${expected}`
		const heading = document.querySelector('h1')?.textContent ?? 'no main heading'
		const failed = expected === 200 ? /doesn’t exist|unexpected error|no main heading/ : /unexpected error|no main heading/
		return failed.test(heading) ? `shows "${heading}"` : null
	}

	function about() {
		const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((el) => !foreign(el) && visible(el))
		const levels = headings.map((el) => Number(el.tagName[1]))
		return {
			url: location.pathname + location.search,
			status: status(),
			title: document.title,
			description: document.querySelector('meta[name=description]')?.content ?? null,
			lang: document.documentElement.lang,
			robots: document.querySelector('meta[name=robots]')?.content ?? null,
			h1: levels.filter((level) => level === 1).length,
			skippedHeading: headings.filter((_, i) => i > 0 && levels[i] > levels[i - 1] + 1).map(describe),
			images: [...document.images].filter((img) => !foreign(img)).map((img) => img.getAttribute('alt')),
		}
	}

	async function scan() {
		const result = await window.axe.run({ exclude: FOREIGN.map((name) => [name]) }, { runOnly: { type: 'tag', values: AXE_TAGS }, resultTypes: ['violations', 'incomplete'] })
		const short = (list) =>
			list.map(({ id, impact, nodes }) => ({
				id,
				impact,
				count: nodes.length,
				nodes: nodes.slice(0, 12).map((node) => ({ target: node.target.join(' '), why: [...node.any, ...node.all, ...node.none].map((check) => check.message).join(' | ').slice(0, 300) })),
			}))
		return { violations: short(result.violations), incomplete: short(result.incomplete), passes: result.passes.length }
	}

	const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
	/** Any CSS color as [r, g, b, alpha 0 to 1]. */
	function rgba(color) {
		canvas.clearRect(0, 0, 1, 1)
		canvas.fillStyle = color
		canvas.fillRect(0, 0, 1, 1)
		const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
		return [r, g, b, a / 255]
	}
	function luminance([r, g, b]) {
		const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
		return 0.2126 * x + 0.7152 * y + 0.0722 * z
	}
	function contrast(a, b) {
		const [hi, lo] = [luminance(rgba(a)), luminance(rgba(b))].sort((x, y) => y - x)
		return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100
	}
	/** The first solid color behind an element. */
	function colorBehind(el) {
		for (let at = el.parentElement; at; at = at.parentElement) {
			const color = getComputedStyle(at).backgroundColor
			if (rgba(color)[3] > 0.99) return color
		}
		return '#fff'
	}

	/** Where keyboard focus is now, and whether a person can see it. */
	function focusStop() {
		const el = document.activeElement
		if (!el || el === document.body || el === document.documentElement) return null
		if (foreign(el)) return 'foreign'
		const style = getComputedStyle(el)
		const box = el.getBoundingClientRect()
		const header = document.querySelector('#site-header')
		// A link that wraps has one box per line; look inside those, not in the gap between them.
		const points = [...el.getClientRects()].flatMap((r) => [0.1, 0.5, 0.9].map((part) => [r.left + r.width * part, r.top + r.height / 2]))
		const onScreen = points.filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight)
		const covered = onScreen.filter(([x, y]) => {
			const top = document.elementsFromPoint(x, y).find((at) => !foreign(at))
			return top && !el.contains(top) && !top.contains(el) && !(top.tagName === 'LABEL')
		})
		return {
			name: describe(el),
			top: Math.round(box.top),
			ring: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2 ? parseFloat(style.outlineWidth) : 0,
			ringContrast: contrast(style.outlineColor, colorBehind(el)),
			offScreen: onScreen.length === 0,
			// A control taller than the screen can only show part of itself.
			covered: onScreen.length > 0 && covered.length === onScreen.length ? 'fully' : covered.length > 0 ? 'partly' : null,
			// One that would fit below the header must be clear of it.
			underHeader: Boolean(header && !header.contains(el) && box.height < innerHeight - header.getBoundingClientRect().bottom && document.elementsFromPoint(box.left + box.width / 2, Math.max(box.top + 2, 1)).find((at) => !foreign(at))?.closest('#site-header')),
		}
	}

	window.siteCheck = {
		contrast,
		focusStop,
		describe,
		visible,
		foreign,
		layout,
		about,
		wrongPage,
		scan,
		/** Wait for the width, fonts and the header's script, then scroll through the page so every lazy image loads. */
		async settle(width) {
			const deadline = Date.now() + 15000
			// A background tab can take a moment to take its new size. Never measure the old one.
			for (let i = 0; innerWidth !== width && i < 40; i++) await wait(50)
			if (innerWidth !== width) return null
			while (document.querySelector('#site-header') && !document.documentElement.style.scrollPaddingTop && Date.now() < deadline) await wait(50)
			await document.fonts.ready
			for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
				scrollTo(0, y)
				await wait(60)
			}
			while ([...document.images].some((img) => visible(img) && !img.complete) && Date.now() < deadline) await wait(100)
			scrollTo(0, 0)
			await wait(50)
			return Boolean(document.documentElement.style.scrollPaddingTop)
		},
	}
})()
