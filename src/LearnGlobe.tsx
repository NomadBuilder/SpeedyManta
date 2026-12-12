import { useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { geoGraticule, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Feature, FeatureCollection } from 'geojson'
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

type LandBundle = {
  land: FeatureCollection
  visited: Feature[]
}

/**
 * Imperative SVG globe — rotation updates paths via refs, not React state,
 * so scrolling the page stays smooth.
 */
export function LearnGlobe() {
  const svgRef = useRef<SVGSVGElement>(null)
  const landRef = useRef<SVGPathElement>(null)
  const gratRef = useRef<SVGPathElement>(null)
  const visitedGRef = useRef<SVGGElement>(null)
  const pointsGRef = useRef<SVGGElement>(null)
  const dataRef = useRef<LandBundle | null>(null)
  const rotRef = useRef<[number, number]>([-20, -12])
  const dragging = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)
  const reduced = useRef(false)
  const visible = useRef(true)

  const visitedAtlas = useMemo(() => {
    const set = new Set<string>()
    for (const c of countries) {
      if (POINT_ONLY.has(c.name)) continue
      set.add(ATLAS_NAME[c.name] ?? c.name)
    }
    return set
  }, [])

  const pointCountries = useMemo(() => countries.filter((c) => POINT_ONLY.has(c.name)), [])

  const graticule = useMemo(() => geoGraticule().step([30, 30])(), [])

  useEffect(() => {
    const projection = geoOrthographic().translate([CX, CY]).scale(R).clipAngle(90)
    const path = geoPath(projection)

    const paint = () => {
      const [λ, φ] = rotRef.current
      projection.rotate([λ, φ, 0])
      if (gratRef.current) gratRef.current.setAttribute('d', path(graticule) ?? '')
      const data = dataRef.current
      if (data && landRef.current) {
        landRef.current.setAttribute('d', path(data.land) ?? '')
      }
      const vg = visitedGRef.current
      if (vg && data) {
        const nodes = vg.querySelectorAll('path')
        data.visited.forEach((f, i) => {
          const el = nodes[i]
          if (el) el.setAttribute('d', path(f) ?? '')
        })
      }
      const pg = pointsGRef.current
      if (pg) {
        const nodes = pg.querySelectorAll('circle')
        pointCountries.forEach((c, i) => {
          const el = nodes[i]
          if (!el) return
          const p = projection([c.lng, c.lat])
          if (!p) {
            el.setAttribute('visibility', 'hidden')
            return
          }
          el.setAttribute('visibility', 'visible')
          el.setAttribute('cx', String(p[0]))
          el.setAttribute('cy', String(p[1]))
        })
      }
    }

    let alive = true
    fetch('/geo/countries-110m.json')
      .then((r) => r.json())
      .then((topo) => {
        if (!alive) return
        const world = feature(topo, topo.objects.countries) as unknown as FeatureCollection
        const land = feature(topo, topo.objects.land) as unknown as FeatureCollection
        const visited = world.features.filter((f) =>
          visitedAtlas.has(String(f.properties?.name ?? '')),
        )
        dataRef.current = { land, visited }

        const vg = visitedGRef.current
        if (vg) {
          vg.replaceChildren()
          for (const f of visited) {
            const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            p.setAttribute('class', 'globe__visited')
            const t = document.createElementNS('http://www.w3.org/2000/svg', 'title')
            t.textContent = String(f.properties?.name ?? '')
            p.appendChild(t)
            vg.appendChild(p)
          }
        }
        const pg = pointsGRef.current
        if (pg) {
          pg.replaceChildren()
          for (const c of pointCountries) {
            const cir = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
            cir.setAttribute('class', 'globe__point')
            cir.setAttribute('r', '3')
            const t = document.createElementNS('http://www.w3.org/2000/svg', 'title')
            t.textContent = c.name
            cir.appendChild(t)
            pg.appendChild(cir)
          }
        }
        paint()
      })
      .catch(() => {
        /* degrades to empty land if topo fails */
      })

    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const stage = svgRef.current?.closest('.globe-stage') ?? svgRef.current
    let io: IntersectionObserver | undefined
    if (stage && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          visible.current = entries.some((e) => e.isIntersecting)
        },
        { rootMargin: '80px' },
      )
      io.observe(stage)
    }

    let raf = 0
    let prev = performance.now()
    let acc = 0
    const tick = (now: number) => {
      const dt = Math.min(40, now - prev)
      prev = now
      acc += dt
      // ~30fps is plenty for slow spin; keeps scroll jank down
      if (acc < 33 && !dragging.current) {
        raf = requestAnimationFrame(tick)
        return
      }
      acc = 0
      if (visible.current && !dragging.current && !reduced.current) {
        const [λ, φ] = rotRef.current
        rotRef.current = [(λ + 33 * 0.012) % 360, φ]
        paint()
      } else if (dragging.current) {
        paint()
      }
      raf = requestAnimationFrame(tick)
    }
    if (!reduced.current) raf = requestAnimationFrame(tick)
    else paint()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [graticule, pointCountries, visitedAtlas])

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
    const [λ, φ] = rotRef.current
    rotRef.current = [λ + dx * 0.35, Math.max(-40, Math.min(40, φ - dy * 0.25))]
  }
  const onPointerUp = () => {
    dragging.current = false
    last.current = null
  }

  const spherePath =
    geoPath(geoOrthographic().translate([CX, CY]).scale(R).clipAngle(90))({
      type: 'Sphere',
    } as GeoPermissibleObjects) ?? ''

  return (
    <div className="globe-stage">
      <svg
        ref={svgRef}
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
          <path ref={gratRef} className="globe__graticule" d="" />
          <path ref={landRef} className="globe__land" d="" />
          <g ref={visitedGRef} />
          <g ref={pointsGRef} />
        </g>

        <path className="globe__sphere" d={spherePath} />
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-shade)" pointerEvents="none" />
      </svg>
    </div>
  )
}
