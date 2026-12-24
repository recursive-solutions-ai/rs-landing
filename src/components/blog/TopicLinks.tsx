import { TopicChips } from '@growth-engine/sdk-client/components'
import { localePrefix } from '@/lib/i18n-utils'

// The SDK writes the links; these variants only restyle its label and chips.
const LABEL =
	'[&_p]:mb-4 [&_p]:text-base [&_p]:font-bold [&_p]:normal-case [&_p]:tracking-normal [&_p]:text-base-content'
const CHIPS =
	'[&_.badge]:h-auto [&_.badge]:min-h-11 [&_.badge]:rounded-full [&_.badge]:px-4 [&_.badge]:py-2 [&_.badge]:text-[15px] [&_.badge]:whitespace-normal'
const LINKS =
	'[&_a]:bg-transparent [&_a]:text-base-content [&_a:hover]:border-primary [&_a:hover]:bg-primary [&_a:hover]:text-primary-content [&_a]:focus-ring-light'

/** Links to the topic pages, in the 2027 design. Renders nothing without topics. */
export function TopicLinks({
	locale,
	className = '',
	...chips
}: Pick<Parameters<typeof TopicChips>[0], 'topics' | 'locale' | 'label' | 'showCounts' | 'currentSlug'> & {
	/** Placement only. */
	className?: string
}) {
	return (
		<TopicChips
			{...chips}
			locale={locale}
			localePrefix={localePrefix(locale)}
			className={`${LABEL} ${CHIPS} ${LINKS} ${className}`}
		/>
	)
}
