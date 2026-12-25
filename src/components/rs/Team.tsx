import type { CSSProperties } from 'react'
import { TEAM } from '@/data/team'
import { S } from './styles'

// The team, three ways. Names, roles, bios and photos all come from `src/data/team.ts`, so adding
// Kyle's photo there fills all three.

const FACE: CSSProperties = { objectFit: 'cover', objectPosition: '50% 20%' }

/** Homepage: four photos in a row, with first name and role. */
export function TeamRow() {
	return (
		<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '16px' }}>
			{TEAM.map((person) => (
				<div key={person.name}>
					{person.photo ? (
						<img
							src={person.photo}
							alt={person.name}
							style={{ display: 'block', width: '100%', aspectRatio: '1', ...FACE, borderRadius: '8px' }}
							loading="lazy"
							decoding="async"
						/>
					) : (
						<div
							style={{
								aspectRatio: '1',
								borderRadius: '8px',
								background: '#2B4D73',
								color: '#65DADD',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								textAlign: 'center',
								fontSize: '14px',
								fontWeight: 600,
							}}
						>
							Photo to come
						</div>
					)}
					<p style={{ margin: '10px 0 0', fontSize: '18px', fontWeight: 600 }}>{person.name}</p>
					<p style={{ margin: '0', fontSize: '15px', color: '#46566A' }}>{person.role}</p>
				</div>
			))}
		</div>
	)
}

/** Contact page: overlapping round photos. */
export function TeamFaces() {
	const circle: CSSProperties = { width: '76px', height: '76px', borderRadius: '50%', border: '4px solid #081624' }
	return (
		<div style={{ display: 'flex' }}>
			{TEAM.map((person, i) => {
				const overlap: CSSProperties = i < TEAM.length - 1 ? { marginRight: '-14px' } : {}
				return person.photo ? (
					<img key={person.name} src={person.photo} alt={person.name} style={{ ...circle, ...FACE, ...overlap }} />
				) : (
					<span
						key={person.name}
						style={{
							...circle,
							...overlap,
							background: '#2B4D73',
							color: '#65DADD',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: '18px',
							fontWeight: 700,
						}}
					>
						{person.name}
					</span>
				)
			})}
		</div>
	)
}

/** About page: a large photo beside the full name, role and bio, two to a row. */
export function TeamCards() {
	return (
		<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: '52px' }}>
			{TEAM.map((person) => (
				<div key={person.name} className="rs-person">
					{person.photo ? (
						<img
							src={person.photo}
							alt={person.fullName}
							style={{
								display: 'block',
								width: '100%',
								aspectRatio: '1 / 1.12',
								...FACE,
								borderRadius: '8px',
								boxShadow: '0 14px 34px rgba(8,22,36,.2)',
							}}
							loading="lazy"
							decoding="async"
						/>
					) : (
						<div
							style={{
								aspectRatio: '1 / 1.12',
								borderRadius: '8px',
								background: 'radial-gradient(95% 130% at 82% -22%, #2C689F 0%, #123A5E 40%, #081624 86%)',
								color: '#65DADD',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: '18px',
								fontWeight: 600,
							}}
						>
							Photo to come
						</div>
					)}
					<div>
						<h3 style={{ margin: '0', fontSize: '28px', letterSpacing: '-0.03em', fontWeight: 600 }}>{person.fullName}</h3>
						<p style={{ margin: '2px 0 12px', fontSize: '17px', fontWeight: 700, color: '#0A5C64' }}>{person.role}</p>
						{person.bio ? <p style={S.text18}>{person.bio}</p> : null}
					</div>
				</div>
			))}
		</div>
	)
}
