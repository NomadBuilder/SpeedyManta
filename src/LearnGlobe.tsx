import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { geoGraticule, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection } from 'geojson'
import { countries } from './learnCountries'

const SIZE = 640
const CX = SIZE / 2
const CY = SIZE / 2
const R = 268

/** Map our labels → Natural Earth / world-atlas names. */
const ATLAS_NAME: Record<string, string> = {
  'United States': 'United States of America',
  'Dominican Republic': 'Dominican Rep.',
  England: 'United Kingdom',
  'East Timor': 'Timor-Leste',
}

/** Too small for the 110m country layer — keep as points. */
const POINT_ONLY = new Set(['Hong Kong', 'Maldives', 'Singapore', 'French Polynesia'])

export function LearnGlobe() {
  const [land, setLand] = useState<FeatureCollection | null>(null)
  const [world, setWorld] = useState<FeatureCollection | null>(null)
  const [rot, setRot] = useState<[number, number]>([-20, -12])
  const reduced = useRef(false)
  const dragging = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    let alive = true
    fetch('/geo/countries-110m.json')
      .then((r) => r.json())
      .then((topo) => {
        if (!alive) return
        // world-atlas Topology objects
        setWorld(feature(topo, topo.objects.countries) as unknown as FeatureCollection)
        setLand(feature(topo, topo.objects.land) as unknown as FeatureCollection)
      })
      .catch(() => {
        /* degrades to empty land if topo fails */
      })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced.current) return
    let raf = 0
    let prev = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(40, now - prev)
      prev = now
      if (!dragging.current) {
        setRot(([λ, φ]) => [(λ + dt * 0.012) % 360, φ])
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const visitedAtlas = useMemo(() => {
    const set = new Set<string>()
    for (const c of countries) {
      if (POINT_ONLY.has(c.name)) continue
      set.add(ATLAS_NAME[c.name] ?? c.name)
    }
    return set
  }, [])

  const pointCountries = useMemo(() => countries.filter((c) => POINT_ONLY.has(c.name)), [])

  const projection = useMemo(
    () => geoOrthographic().translate([CX, CY]).scale(R).rotate([rot[0], rot[1], 0]).clipAngle(90),
    [rot],
  )
  const path = useMemo(() => geoPath(projection), [projection])
  const graticule = useMemo(() => geoGraticule().step([30, 30])(), [])

  const spherePath = path({ type: 'Sphere' } as GeoPermissibleObjects) ?? ''
  const graticulePath = path(graticule) ?? ''
  const landPath = land ? (path(land) ?? '') : ''

  const visitedPaths =
    world?.features
      .filter((f) => visitedAtlas.has(String(f.properties?.name ?? '')))
      .map((f) => ({
        name: String(f.properties?.name ?? ''),
        d: path(f) ?? '',
      }))
      .filter((f) => f.d) ?? []

  const points = pointCountries
    .map((c) => {
      const p = projection([c.lng, c.lat])
      if (!p) return null
      return { name: c.name, x: p[0], y: p[1] }
    })
    .filter(Boolean) as { name: string; x: number; y: number }[]

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    dragging.current = true
    last.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragging.current || !last.current) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    last.current = { x: e.clientX, y: e.clientY }
    setRot(([λ, φ]) => [λ + dx * 0.35, Math.max(-40, Math.min(40, φ - dy * 0.25))])
  }
  const onPointerUp = () => {
    dragging.current = false
    last.current = null
  }

  return (
    <div className="globe-stage">
      <svg
        className="globe"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label="Interactive globe of places Speedy Manta has travelled"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <defs>
          <radialGradient id="globe-ocean" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1b6f8c" />
            <stop offset="42%" stopColor="#0a4560" />
            <stop offset="100%" stopColor="#031018" />
          </radialGradient>
          <radialGradient id="globe-shade" cx="30%" cy="28%" r="65%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>

        <circle className="globe__halo" cx={CX} cy={CY} r={R + 18} />
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-ocean)" />

        <g clipPath="url(#globe-clip)">
          <path className="globe__graticule" d={graticulePath} />
          {landPath ? <path className="globe__land" d={landPath} /> : null}
          {visitedPaths.map((f) => (
            <path key={f.name} className="globe__visited" d={f.d}>
              <title>{f.name}</title>
            </path>
          ))}
          {points.map((p) => (
            <circle key={p.name} className="globe__point" cx={p.x} cy={p.y} r="3">
              <title>{p.name}</title>
            </circle>
          ))}
        </g>

        <path className="globe__sphere" d={spherePath} />
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-shade)" pointerEvents="none" />
      </svg>
      <p className="globe-hint">Drag to turn the globe</p>
    </div>
  )
}
