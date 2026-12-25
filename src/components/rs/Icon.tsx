import type { ReactNode } from 'react'
import { S } from './styles'

/** The 24 by 24 line icons used across the 2027 design (Lucide, drawn inline). Decoration only: the words sit beside them. */
export function Icon({
	size,
	width = 2,
	color = 'currentColor',
	children,
}: {
	size: number
	/** Line thickness. */
	width?: number
	color?: string
	children: ReactNode
}) {
	return (
		<svg
			aria-hidden="true"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke={color}
			strokeWidth={width}
			strokeLinecap="round"
			strokeLinejoin="round"
			style={S.icon}
		>
			{children}
		</svg>
	)
}
