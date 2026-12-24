import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { BeforeAfterTable, Screenshot } from "./story"

const shot = { src: "/shot.webp", alt: "A page", width: 1400, height: 950, sizes: "100vw", subject: "the new homepage", children: "Caption" }
const nameOf = (html: string) => html.match(/aria-label="([^"]*)"/)?.[1]

describe("Screenshot", () => {
	it("names the link with the words on screen first, then what it shows", () => {
		const html = renderToStaticMarkup(createElement(Screenshot, { ...shot, hint: "Select image to view full size" }))
		expect(nameOf(html)).toBe("Select image to view full size: the new homepage (opens in a new tab)")
		expect(html).toContain(">Select image to view full size</span>")
	})

	it("still says what the link does when no words show under the image", () => {
		const html = renderToStaticMarkup(createElement(Screenshot, shot))
		expect(nameOf(html)).toBe("View full-size screenshot: the new homepage (opens in a new tab)")
		expect(html).not.toContain(">View full-size screenshot</span>")
	})
})

describe("BeforeAfterTable", () => {
	it("names the area that scrolls sideways, for when it takes keyboard focus", () => {
		const rows = [["Clicks", "5", "11"]] as const
		expect(nameOf(renderToStaticMarkup(createElement(BeforeAfterTable, { rows, caption: "Search" })))).toBe("Search")
		expect(nameOf(renderToStaticMarkup(createElement(BeforeAfterTable, { rows })))).toBe("Before and after")
	})
})
