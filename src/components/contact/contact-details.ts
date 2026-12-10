const HIDDEN_KEYS = new Set(["bookingurl", "bookingcta"])
const BARE_URL = /^https?:\/\/\S+$/i

/** Rows of remote `config.contact` that are safe to show a visitor (no machine-ish entries). */
export function visibleContactRows(data: Record<string, unknown>): [string, string | number | boolean][] {
	// Remote config can hold nested objects; String() would print "[object Object]".
	return Object.entries(data).filter((entry): entry is [string, string | number | boolean] => {
		const [k, v] = entry
		if (typeof v !== "string" && typeof v !== "number" && typeof v !== "boolean") return false
		if (HIDDEN_KEYS.has(k.toLowerCase())) return false
		if (typeof v === "string" && BARE_URL.test(v.trim())) return false
		return true
	})
}
