import NotFound from "./[locale]/not-found"

// Reached only for paths that never resolve a locale (e.g. an unknown first
// segment containing a dot). The same message without the header and footer.
export default function RootNotFound() {
	return (
		<main className="flex-1">
			<NotFound />
		</main>
	)
}
