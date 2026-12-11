import { useEffect } from 'react'

const bubbles = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 4 + ((i * 7) % 11),
  dur: 14 + ((i * 5) % 16),
  delay: -((i * 3.1) % 20),
}))

const snowLayers = [
  { speed: 0.12, count: 16, min: 1.2, max: 2.4 },
  { speed: 0.3, count: 12, min: 2, max: 3.4 },
  { speed: 0.55, count: 8, min: 3, max: 5 },
].map((l, li) => ({
  ...l,
  dots: Array.from({ length: l.count }, (_, i) => ({
    left: (i * 53 + 7 + li * 19) % 100,
    top: (i * 29 + 13 + li * 31) % 100,
    size: l.min + (((i * 3 + li) % 5) / 4) * (l.max - l.min),
    dur: 16 + ((i * 7 + li * 3) % 18),
    delay: -((i * 2.3) % 24),
  })),
}))

const MAX_DEPTH = 5000

function zoneFor(depth: number) {
  if (depth < 200) return 'Sunlight zone'
  if (depth < 1000) return 'Twilight zone'
  if (depth < 4000) return 'Midnight zone'
  return 'The abyss'
}

function lightAt(depth: number) {
  const pct = 100 * Math.exp(-depth / 43.4)
  if (pct >= 10) return `${Math.round(pct)}%`
  if (pct >= 1) return `${pct.toFixed(1)}%`
  if (pct >= 0.1) return `${pct.toFixed(2)}%`
  return 'none'
}

const WATER: [number, [number, number, number]][] = [
  [0, [60, 192, 218]],
  [100, [27, 149, 181]],
  [250, [14, 99, 132]],
  [600, [8, 64, 92]],
  [1200, [5, 44, 67]],
  [2500, [3, 26, 43]],
  [4000, [2, 15, 25]],
  [5000, [1, 8, 14]],
]

function pchip(xs: number[], ys: number[]) {
  const n = xs.length
  const h: number[] = []
  const del: number[] = []
  for (let k = 0; k < n - 1; k++) {
    h.push(xs[k + 1] - xs[k])
    del.push((ys[k + 1] - ys[k]) / h[k])
  }
  const m: number[] = new Array(n).fill(0)
  m[0] = del[0]
  m[n - 1] = del[n - 2]
  for (let k = 1; k < n - 1; k++) {
    if (del[k - 1] * del[k] <= 0) m[k] = 0
    else {
      const w1 = 2 * h[k] + h[k - 1]
      const w2 = h[k] + 2 * h[k - 1]
      m[k] = (w1 + w2) / (w1 / del[k - 1] + w2 / del[k])
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0]
    if (x >= xs[n - 1]) return ys[n - 1]
    let k = 0
    while (x > xs[k + 1]) k++
    const t = (x - xs[k]) / h[k]
    const t2 = t * t
    const t3 = t2 * t
    return (
      (2 * t3 - 3 * t2 + 1) * ys[k] +
      (t3 - 2 * t2 + t) * h[k] * m[k] +
      (-2 * t3 + 3 * t2) * ys[k + 1] +
      (t3 - t2) * h[k] * m[k + 1]
    )
  }
}

const WATER_DARK: [number, [number, number, number]][] = [
  [0, [12, 62, 86]],
  [100, [8, 44, 64]],
  [250, [5, 30, 45]],
  [600, [3, 20, 30]],
  [1200, [2, 13, 20]],
  [2500, [1, 8, 12]],
  [4000, [1, 5, 8]],
  [5000, [0, 3, 5]],
]

const curvesFor = (table: typeof WATER) =>
  [0, 1, 2].map((ch) =>
    pchip(
      table.map(([d]) => Math.log1p(d)),
      table.map(([, c]) => c[ch]),
    ),
  )

const waterCurves = { a: curvesFor(WATER), b: curvesFor(WATER_DARK) }

function waterAt(d: number, variant: 'a' | 'b') {
  const x = Math.log1p(Math.max(0, Math.min(MAX_DEPTH, d)))
  return waterCurves[variant].map((f) => Math.round(f(x))).join(',')
}

function absTop(el: HTMLElement) {
  let y = 0
  let node: HTMLElement | null = el
  while (node) {
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return y
}

export function useDescent(variant: 'a' | 'b', endDepth = MAX_DEPTH) {
  useEffect(() => {
    const site = document.querySelector<HTMLElement>('.site')!
    const water = document.querySelector<HTMLElement>('.water')!
    const gZone = document.querySelector<HTMLElement>('.gauge__zone')!
    const gDepth = document.querySelector<HTMLElement>('.gauge__depth')!
    const gStat = document.querySelector<HTMLElement>('.gauge__stat')!
    const gauge = document.querySelector<HTMLElement>('.gauge')!
    const layers = Array.from(document.querySelectorAll<HTMLElement>('.snow__layer'))
    const bands = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'))

    let depthAt: (probe: number) => number = () => 0
    let targetY = window.scrollY
    let shownY = targetY
    let last = 0
    let raf = 0
    let lastText = -1

    const measure = () => {
      const lead = window.innerHeight * 0.22
      const ys = [0]
      const ds = [0]
      bands.forEach((el) => {
        const y = absTop(el)
        if (y > ys[ys.length - 1]) {
          ys.push(y)
          ds.push(Number(el.dataset.depth))
        }
      })
      const endY = document.documentElement.scrollHeight - window.innerHeight + lead
      if (endY > ys[ys.length - 1]) {
        ys.push(endY)
        ds.push(endDepth)
      }
      depthAt = pchip(ys, ds)
    }

    const apply = (y: number) => {
      const lead = window.innerHeight * 0.22
      const d = Math.max(0, Math.min(MAX_DEPTH, depthAt(y + Math.min(y, lead))))
      site.style.setProperty('--d', d.toFixed(2))
      gauge.style.setProperty('--f', (d / MAX_DEPTH).toFixed(5))
      const top = waterAt(d, variant)
      const bottom = waterAt(d + 280 + d * 0.12, variant)
      water.style.background = `linear-gradient(180deg, rgb(${top}), rgb(${bottom}))`
      const m = Math.round(d)
      if (m !== lastText) {
        lastText = m
        gZone.textContent = zoneFor(m)
        gDepth.textContent = `${m.toLocaleString('en-US')} m`
        gStat.textContent = `${Math.round(1 + m / 10).toLocaleString('en-US')} atm \u00b7 light ${lightAt(m)}`
      }
      const vh = window.innerHeight
      layers.forEach((l) => {
        const speed = Number(l.dataset.speed)
        l.style.transform = `translate3d(0, ${-((y * speed) % vh).toFixed(2)}px, 0)`
      })
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
      last = now
      shownY += (targetY - shownY) * (1 - Math.exp(-dt / 0.14))
      if (Math.abs(targetY - shownY) < 0.15) shownY = targetY
      apply(shownY)
      if (shownY === targetY) {
        raf = 0
        last = 0
      } else raf = requestAnimationFrame(frame)
    }

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onScroll = () => {
      targetY = window.scrollY
      kick()
    }

    const onResize = () => {
      measure()
      targetY = window.scrollY
      shownY = targetY
      apply(shownY)
    }

    onResize()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    const settle = window.setTimeout(onResize, 600)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
      window.clearTimeout(settle)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [variant, endDepth])
}

export function Band({ m, label, note }: { m: number; label: string; note: string }) {
  return (
    <div className="band reveal" data-depth={m}>
      <span className="band__m">
        {m.toLocaleString('en-US')}
        <small>m</small>
      </span>
      <span className="band__zone">{label}</span>
      <span className="band__note">{note}</span>
    </div>
  )
}

export function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
}

export function OceanLayers() {
  return (
    <>
      <div className="water" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="beam" aria-hidden="true" />

      <div className="snow" aria-hidden="true">
        {snowLayers.map((l) => (
          <div className="snow__layer" data-speed={l.speed} key={l.speed}>
            {[0, 1].map((c) => (
              <div className="snow__copy" key={c}>
                {l.dots.map((d, i) => (
                  <span
                    key={i}
                    style={{
                      left: `${d.left}%`,
                      top: `${d.top}%`,
                      width: d.size,
                      height: d.size,
                      animationDuration: `${d.dur}s`,
                      animationDelay: `${d.delay}s`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="bubbles" aria-hidden="true">
        {bubbles.map((b, i) => (
          <span
            key={i}
            style={{
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      <aside className="gauge" aria-hidden="true">
        <span className="gauge__zone">Sunlight zone</span>
        <span className="gauge__depth">0 m</span>
        <span className="gauge__stat">1 atm · light 100%</span>
        <span className="gauge__rail">
          <i className="gauge__tick" style={{ top: '4%' }}>200</i>
          <i className="gauge__tick" style={{ top: '20%' }}>1,000</i>
          <i className="gauge__tick" style={{ top: '80%' }}>4,000</i>
          <span className="gauge__marker" />
        </span>
      </aside>
    </>
  )
}
