import { SHELL } from "./blocks"

/** One reading column for a title and its text: about 75 characters a line. */
export const COLUMN = "mx-auto max-w-[42.5rem]"

/** Navy header of a page that is mostly text: a blog post or a legal page. */
export function ArticleHeader({ title, children }: { title: string; children?: React.ReactNode }) {
	return (
		<header className="bg-neutral text-neutral-content">
			<div className={`${SHELL} py-[clamp(3rem,5vw,5rem)]`}>
				<div className={COLUMN}>
					<h1 className="text-[clamp(2rem,3.6vw,2.875rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-balance">
						{title}
					</h1>
					{children}
				</div>
			</div>
		</header>
	)
}
