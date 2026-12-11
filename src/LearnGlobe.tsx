import { useId } from 'react'
import { countries } from './learnCountries'

const W = 900
const H = 460
const PAD_X = 28
const PAD_Y = 36

function project(lat: number, lng: number) {
  const x = PAD_X + ((lng + 180) / 360) * (W - PAD_X * 2)
  const y = PAD_Y + ((90 - lat) / 180) * (H - PAD_Y * 2)
  return { x, y }
}

/** Soft landmass hints — approximate blobs, not a political map. */
const lands = [
  'M 145 118 C 190 95 250 105 268 145 C 285 185 250 210 205 205 C 160 200 120 160 145 118 Z',
  'M 210 220 C 245 215 270 245 255 285 C 240 320 200 335 175 310 C 150 285 175 230 210 220 Z',
  'M 390 95 C 450 80 510 95 545 130 C 575 160 560 195 510 200 C 455 205 400 175 385 140 C 375 118 370 105 390 95 Z',
  'M 430 205 C 470 200 490 235 475 270 C 460 300 425 305 410 275 C 395 245 410 210 430 205 Z',
  'M 500 250 C 535 245 555 275 545 305 C 535 330 505 340 490 315 C 475 290 485 255 500 250 Z',
  'M 620 145 C 690 125 780 140 810 175 C 835 205 820 245 770 250 C 720 255 660 230 635 195 C 615 170 605 155 620 145 Z',
  'M 700 255 C 745 250 780 280 770 320 C 760 355 720 365 690 340 C 670 315 680 260 700 255 Z',
  'M 760 340 C 800 335 835 360 825 390 C 815 415 780 420 760 395 C 745 375 750 345 760 340 Z',
]

export function LearnGlobe() {
  const gid = useId().replace(/:/g, '')
  const dots = countries.map((c) => ({ ...c, ...project(c.lat, c.lng) }))

  return (
    <svg
      className="globe"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Quiet map of places Speedy Manta has travelled"
    >
      <defs>
        <linearGradient id={`${gid}-sea`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a3a52" />
          <stop offset="45%" stopColor="#062636" />
          <stop offset="100%" stopColor="#03141f" />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="55%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(143, 210, 230, 0.16)" />
          <stop offset="55%" stopColor="rgba(143, 210, 230, 0.04)" />
          <stop offset="100%" stopColor="rgba(143, 210, 230, 0)" />
        </radialGradient>
        <filter id={`${gid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      <rect x="0" y="0" width={W} height={H} rx="4" fill={`url(#${gid}-sea)`} />
      <rect x="0" y="0" width={W} height={H} rx="4" fill={`url(#${gid}-glow)`} />

      {[-60, -30, 0, 30, 60].map((lat) => {
        const y = PAD_Y + ((90 - lat) / 180) * (H - PAD_Y * 2)
        return (
          <line
            key={lat}
            x1={PAD_X}
            x2={W - PAD_X}
            y1={y}
            y2={y}
            stroke="rgba(233,248,250,0.05)"
            strokeWidth="1"
          />
        )
      })}

      <g opacity="0.18" filter={`url(#${gid}-soft)`}>
        {lands.map((d, i) => (
          <path key={i} d={d} fill="rgba(180, 220, 230, 0.55)" />
        ))}
      </g>

      <g className="globe__dots">
        {dots.map((d) => (
          <circle key={d.name} cx={d.x} cy={d.y} r="2.4" className="globe__dot">
            <title>{d.name}</title>
          </circle>
        ))}
      </g>

      <rect
        x="0.5"
        y="0.5"
        width={W - 1}
        height={H - 1}
        rx="4"
        fill="none"
        stroke="rgba(233,248,250,0.12)"
      />
    </svg>
  )
}
