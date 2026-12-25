'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/rs/Icon'
import { S } from '@/components/rs/styles'
import { CTA } from '@/components/site/blocks'
import { localizedPath } from '@/lib/i18n-utils'
import { NAV_ITEMS, currentNavKey, sitePath, type MenuLink } from './chrome-links'
import { NAV_ICONS } from './nav-icons'

const HEADER_ID = 'site-header'
const PHONE_MENU_ID = 'site-phone-menu'
const menuId = (key: string) => `site-menu-${key}`

/**
 * Without JS no button can open a menu. The phone menu is made of `<details>`, which work on their
 * own, so it shows at every width, and the header scrolls away because it is taller than usual.
 */
const NO_JS_CSS = `
#${HEADER_ID}{position:static!important}
#${HEADER_ID} .rs-nav,#${HEADER_ID} .rs-menu-button{display:none}
#${PHONE_MENU_ID}{display:flex!important}
html{scroll-padding-top:0}`

const isCurrent = (link: MenuLink, path: string) => path === link.href || Boolean(link.covers?.includes(path))

/**
 * 2027 site header. It stays at the top of the screen. Services and Industries open on hover, click,
 * tap or keyboard, one at a time. On phones the same links are in a panel behind the Menu button.
 */
export function SiteHeader({ locale }: { locale: string }) {
	/** The open drop-down's key. */
	const [open, setOpen] = useState<string | null>(null)
	const [phoneMenu, setPhoneMenu] = useState(false)
	/** A menu the mouse opened stays open on the first click, so the click does not seem to close it. */
	const byHover = useRef(false)
	const header = useRef<HTMLElement>(null)
	/** The row with the logo and the menus, without the phone menu under it. */
	const bar = useRef<HTMLDivElement>(null)
	const pathname = usePathname() ?? '/'
	const path = sitePath(pathname, locale)
	const current = currentNavKey(pathname, locale)
	const to = (href: string) => localizedPath(href, locale)

	function show(key: string | null, hover = false) {
		byHover.current = key !== null && hover
		setOpen(key)
	}
	function close() {
		show(null)
		setPhoneMenu(false)
	}

	// Back and forward buttons; link clicks close the menus themselves.
	useEffect(close, [pathname])

	// A tap elsewhere closes an open menu.
	useEffect(() => {
		if (!open) return
		const onDown = (e: PointerEvent) => {
			const inside = header.current?.querySelector(`[data-menu="${open}"]`)
			if (!inside?.contains(e.target as Node)) show(null)
		}
		document.addEventListener('pointerdown', onDown)
		return () => document.removeEventListener('pointerdown', onDown)
	}, [open])

	// The header is sticky, so keyboard focus scrolled to the top edge (Shift+Tab)
	// would land underneath it (WCAG 2.4.11). The root layout sets a static
	// scroll padding; this keeps it equal to the real height when larger text makes
	// the bar taller. Clearing the inline value on unmount falls back to the baseline.
	useEffect(() => {
		const row = bar.current
		if (!row) return
		const root = document.documentElement
		const observer = new ResizeObserver(() => {
			root.style.scrollPaddingTop = `${row.offsetHeight + 1}px`
		})
		observer.observe(row)
		return () => {
			observer.disconnect()
			root.style.scrollPaddingTop = ''
		}
	}, [])

	return (
		<header
			id={HEADER_ID}
			ref={header}
			onClick={(e) => {
				if ((e.target as HTMLElement).closest('a')) close()
			}}
			className="rs-site"
			style={{ background: '#081624', borderBottom: '1px solid #23364A', position: 'sticky', top: 0, zIndex: 50 }}
		>
			<noscript>
				<style>{NO_JS_CSS}</style>
			</noscript>
			<div
				ref={bar}
				style={{
					maxWidth: '1136px',
					margin: '0 auto',
					padding: '14px 24px',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					gap: '10px 28px',
				}}
			>
				<Link
					href={to('/')}
					onClick={(e) => {
						// Already home: a link to the same page would leave the scroll where it is.
						const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
						if (path === '/' && !newTab) window.scrollTo(0, 0)
					}}
				>
					<img
						src="/2027/logo.png"
						alt="Recursive Solutions, home"
						className="rs-logo"
						style={{ display: 'block', width: '196px', height: 'auto', aspectRatio: '723 / 140' }}
					/>
				</Link>
				<nav aria-label="Main" className="rs-nav" style={{ alignItems: 'center', gap: '6px 26px' }}>
					{NAV_ITEMS.map((item) => {
						const here = current === item.key
						if ('href' in item) {
							return (
								<Link
									key={item.key}
									href={to(item.href)}
									aria-current={path === item.href ? 'page' : here ? 'true' : undefined}
									className={`rs-nav-link${here ? ' rs-here' : ''}`}
								>
									{item.label}
								</Link>
							)
						}
						return (
							<div
								key={item.key}
								data-menu={item.key}
								className="rs-drop"
								onMouseEnter={() => {
									if (open !== item.key) show(item.key, true)
								}}
								onMouseLeave={() => show(null)}
								onBlur={(e) => {
									if (!e.currentTarget.contains(e.relatedTarget)) show(null)
								}}
								onKeyDown={(e) => {
									if (e.key !== 'Escape' || open !== item.key) return
									show(null)
									e.currentTarget.querySelector('button')?.focus()
								}}
							>
								<button
									type="button"
									aria-expanded={open === item.key}
									aria-controls={menuId(item.key)}
									aria-current={here ? 'true' : undefined}
									onClick={() => show(open === item.key && !byHover.current ? null : item.key)}
									className={`rs-nav-link${here ? ' rs-here' : ''}`}
								>
									{item.label}
									<span className="rs-chevron">
										<Icon size={16} width={2.6}>
											<path d="m6 9 6 6 6-6" />
										</Icon>
									</span>
								</button>
								<div id={menuId(item.key)} className="rs-drop-panel" hidden={open !== item.key}>
									<div className="rs-drop-box">
										<div className="rs-drop-list">
											{item.links.map((link) => (
												<Link
													key={link.href}
													href={to(link.href)}
													aria-current={path === link.href ? 'page' : undefined}
													className={`rs-drop-item${isCurrent(link, path) ? ' rs-current' : ''}`}
												>
													<span className="rs-drop-icon">
														<Icon size={23}>{NAV_ICONS[link.icon]}</Icon>
													</span>
													<span style={S.shrink}>
														<strong>{link.label}</strong>
														<span className="rs-drop-text">{link.text}</span>
													</span>
												</Link>
											))}
										</div>
										{item.all ? (
											<Link href={to(item.all.href)} aria-current={path === item.all.href ? 'page' : undefined} className="rs-drop-all">
												{item.all.label}
											</Link>
										) : null}
									</div>
								</div>
							</div>
						)
					})}
					<Link href={to(CTA.href)} style={S.button}>
						{CTA.label}
					</Link>
				</nav>
				<button
					type="button"
					aria-expanded={phoneMenu}
					aria-controls={PHONE_MENU_ID}
					onClick={() => setPhoneMenu(!phoneMenu)}
					className="rs-menu-button"
					style={{
						font: 'inherit',
						fontSize: '17px',
						fontWeight: 700,
						color: '#F9F8F4',
						background: 'transparent',
						border: '1.5px solid #4A6784',
						borderRadius: '6px',
						padding: '10px 16px',
						alignItems: 'center',
						gap: '10px',
						cursor: 'pointer',
					}}
				>
					<Icon size={20} width={2.6} color="#65DADD">
						<path d="M4 5h16" />
						<path d="M4 12h16" />
						<path d="M4 19h16" />
					</Icon>
					{phoneMenu ? 'Close' : 'Menu'}
				</button>
			</div>
			<nav
				id={PHONE_MENU_ID}
				aria-label="Main, phone"
				className="rs-phone-menu"
				style={{
					// Not `hidden`, which the no-JS style could not undo.
					...(phoneMenu ? {} : { display: 'none' }),
					flexDirection: 'column',
					padding: '4px 24px 26px',
					// A long menu scrolls inside the screen, because the header does not scroll away.
					maxHeight: 'calc(100dvh - 80px)',
					overflowY: 'auto',
				}}
			>
				{NAV_ITEMS.map((item) => {
					if ('href' in item) {
						return (
							<Link key={item.key} href={to(item.href)} aria-current={path === item.href ? 'page' : undefined} className="rs-phone-link">
								{item.label}
							</Link>
						)
					}
					return (
						<details key={item.key} className="rs-phone-group">
							<summary>
								{item.label}
								<span className="rs-chevron">
									<Icon size={22} width={2.6} color="#65DADD">
										<path d="m6 9 6 6 6-6" />
									</Icon>
								</span>
							</summary>
							<div className="rs-phone-links">
								{item.links.map((link) => (
									<Link
										key={link.href}
										href={to(link.href)}
										aria-current={path === link.href ? 'page' : undefined}
										className={isCurrent(link, path) ? 'rs-current' : undefined}
									>
										<span className="rs-drop-icon">
											<Icon size={20}>{NAV_ICONS[link.icon]}</Icon>
										</span>
										{link.label}
									</Link>
								))}
								{item.all ? (
									<Link href={to(item.all.href)} aria-current={path === item.all.href ? 'page' : undefined} className="rs-phone-all">
										{item.all.label}
									</Link>
								) : null}
							</div>
						</details>
					)
				})}
				<div style={{ borderTop: '1px solid #23364A', paddingTop: '22px' }}>
					<Link href={to(CTA.href)} className="rs-lift" style={S.buttonBig}>
						{CTA.label}
					</Link>
				</div>
			</nav>
		</header>
	)
}
