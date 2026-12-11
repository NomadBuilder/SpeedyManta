import { useEffect, useId, useRef, useState } from 'react'
import { countries, type Country, type Region } from './learnCountries'

const R = 168
const CX = 200
const CY = 200

function project(lat: number, lng: number, rot: number) {
  const λ = ((lng + rot) * Math.PI) / 180
  const φ = (lat * Math.PI) / 180
  const x = CX + R * Math.cos(φ) * Math.sin(λ)
  const y = CY - R * Math.sin(φ)
  const z = Math.cos(φ) * Math.cos(λ)
  return { x, y, z, visible: z > -0.08 }
}

type Props = {
  active: string | null
  region: Region | 'All'
  onHover: (name: string | null) => void
  onSelect: (c: Country) => void
}

export function LearnGlobe({ active, region, onHover, onSelect }: Props) {
  const gid = useId().replace(/:/g, '')
  const [rot, setRot] = useState(-20)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced.current) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(40, now - last)
      last = now
      setRot((r) => (r + dt * 0.008) % 360)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const dots = countries
    .filter((c) => region === 'All' || c.region === region)
    .map((c) => ({ c, p: project(c.lat, c.lng, rot) }))
    .filter((d) => d.p.visible)
    .sort((a, b) => a.p.z - b.p.z)

  return (
    <svg
      className="globe"
      viewBox="0 0 400 400"
      role="img"
      aria-label="Globe showing fifty-nine countries Speedy Manta has visited"
    >
      <defs>
        <radialGradient id={`${gid}-ocean`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#1a6f8c" />
          <stop offset="45%" stopColor="#0b3f58" />
          <stop offset="100%" stopColor="#031420" />
        </radialGradient>
        <radialGradient id={`${gid}-shine`} cx="30%" cy="28%" r="55%">
          <stop offset="0%" stopColor="rgba(243,236,221,0.28)" />
          <stop offset="55%" stopColor="rgba(243,236,221,0)" />
        </radialGradient>
        <clipPath id={`${gid}-clip`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <circle className="globe__halo" cx={CX} cy={CY} r={R + 14} />
      <circle cx={CX} cy={CY} r={R} fill={`url(#${gid}-ocean)`} />

      <g clipPath={`url(#${gid}-clip)`} opacity={0.35}>
        {[-60, -30, 0, 30, 60].map((lat) => {
          const y = CY - R * Math.sin((lat * Math.PI) / 180)
          const half = R * Math.cos((lat * Math.PI) / 180)
          return (
            <ellipse
              key={lat}
              cx={CX}
              cy={y}
              rx={half}
              ry={Math.max(3, half * 0.18)}
              fill="none"
              stroke="rgba(233,248,250,0.22)"
              strokeWidth={0.8}
            />
          )
        })}
        {[-90, -45, 0, 45, 90, 135].map((lng) => {
          const λ = ((lng + rot) * Math.PI) / 180
          const pts: string[] = []
          for (let lat = -80; lat <= 80; lat += 4) {
            const φ = (lat * Math.PI) / 180
            const x = CX + R * Math.cos(φ) * Math.sin(λ)
            const y = CY - R * Math.sin(φ)
            const z = Math.cos(φ) * Math.cos(λ)
            if (z > 0) pts.push(`${x},${y}`)
          }
          return pts.length > 2 ? (
            <polyline
              key={lng}
              points={pts.join(' ')}
              fill="none"
              stroke="rgba(233,248,250,0.14)"
              strokeWidth={0.7}
            />
          ) : null
        })}
      </g>

      <circle cx={CX} cy={CY} r={R} fill={`url(#${gid}-shine)`} pointerEvents="none" />
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke="rgba(243,236,221,0.28)"
        strokeWidth={1.2}
        pointerEvents="none"
      />

      {dots.map(({ c, p }) => {
        const isActive = active === c.name
        const size = 2.2 + Math.max(0, p.z) * 2.4
        return (
          <g key={c.name}>
            <title>{c.name}</title>
            {isActive ? (
              <circle
                cx={p.x}
                cy={p.y}
                r={size + 6}
                fill="none"
                stroke="rgba(243,236,221,0.55)"
                strokeWidth={1}
              />
            ) : null}
            <circle
              className={`globe__dot${isActive ? ' is-active' : ''}`}
              cx={p.x}
              cy={p.y}
              r={size}
              onMouseEnter={() => onHover(c.name)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(c.name)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(c)}
              tabIndex={0}
              role="button"
              aria-label={c.name}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(c)
                }
              }}
            />
          </g>
        )
      })}
    </svg>
  )
}
