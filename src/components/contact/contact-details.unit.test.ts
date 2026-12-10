import { describe, expect, it } from "vitest"
import { visibleContactRows } from "./contact-details"

describe("visibleContactRows", () => {
	it("keeps real contact details", () => {
		const data = { email: "a@b.com", phone: "+1 555 0100", address: "1 Main St", hours: "9-5" }
		expect(visibleContactRows(data)).toEqual(Object.entries(data))
	})
	it("hides booking keys and bare URLs", () => {
		const rows = visibleContactRows({
			bookingUrl: "https://www.recursive-solutions.com/#contact",
			bookingCta: "Book",
			website: "https://example.com",
			email: "a@b.com",
		})
		expect(rows).toEqual([["email", "a@b.com"]])
	})
	it("drops nested objects", () => {
		expect(visibleContactRows({ x: { a: 1 }, phone: "1" })).toEqual([["phone", "1"]])
	})
})
