import { ArticleHeader, COLUMN } from "./ArticleHeader"
import { PageFrame, SECTION } from "./blocks"

/** A legal page: title and date over plain HTML, which takes the blog post text styles. */
export function LegalDocument({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
	return (
		<PageFrame>
			<ArticleHeader title={title}>
				<p className="mt-5 text-neutral-content/90">Last updated: {updated}</p>
			</ArticleHeader>
			<div className={SECTION}>
				<div className={`${COLUMN} article-body`}>
					<div className="prose prose-lg max-w-none">{children}</div>
				</div>
			</div>
		</PageFrame>
	)
}
