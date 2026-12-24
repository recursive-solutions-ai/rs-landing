import { COLUMN } from "./ArticleHeader"
import { SECTION } from "./blocks"
import { ScrollFocus } from "./ScrollFocus"

/**
 * The reading column under an `ArticleHeader`, with the text styles of a blog post
 * (`.article-body` in globals.css). A table or code block too wide for the column
 * scrolls sideways.
 */
export function ArticleBody({ children }: { children: React.ReactNode }) {
	return (
		<div className={SECTION}>
			<ScrollFocus selector="table, pre" className={`${COLUMN} article-body`}>
				{children}
			</ScrollFocus>
		</div>
	)
}
