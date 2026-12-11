type Pt = [number, number]

function smooth(pts: Pt[]) {
  const t = 0.5
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1[0] + ((p2[0] - p0[0]) * t) / 3
    const c1y = p1[1] + ((p2[1] - p0[1]) * t) / 3
    const c2x = p2[0] - ((p3[0] - p1[0]) * t) / 3
    const c2y = p2[1] - ((p3[1] - p1[1]) * t) / 3
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`
  }
  return d
}

function Arrow({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
  )
}

export function DiveProfile() {
  const nodes: { n: number; name: string; sub: string; x: number; y: number; side: 'dl' | 'ur' | 'bottom' }[] = [
    { n: 1, name: 'Diligence', sub: 'listen', x: 150, y: 128, side: 'dl' },
    { n: 2, name: 'Specs', sub: 'define', x: 275, y: 190, side: 'dl' },
    { n: 3, name: 'Wireframes', sub: 'structure', x: 395, y: 245, side: 'dl' },
    { n: 4, name: 'Mockups', sub: 'design', x: 515, y: 296, side: 'dl' },
    { n: 5, name: 'Build', sub: 'make', x: 650, y: 334, side: 'bottom' },
    { n: 6, name: 'QA', sub: 'prove', x: 790, y: 232, side: 'ur' },
    { n: 7, name: 'Support', sub: 'keep', x: 915, y: 118, side: 'ur' },
  ]
  const path = smooth([
    [30, 46],
    [88, 62],
    ...nodes.slice(0, 4).map((n): Pt => [n.x, n.y]),
    [585, 326],
    [650, 334],
    [715, 318],
    [790, 232],
    [915, 118],
    [975, 90],
  ])
  return (
    <svg viewBox="0 0 1000 410" role="img" aria-label="A dive profile showing the seven stages: three descent stages, building at the bottom, then QA and support on the way back up.">
      <defs>
        <linearGradient id="dp-zone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f3ecdd" stopOpacity="0.1" />
          <stop offset="1" stopColor="#f3ecdd" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="100" y="12" width="400" height="388" rx="14" fill="url(#dp-zone)" />
      <rect x="520" y="12" width="190" height="388" rx="14" fill="url(#dp-zone)" />
      <rect x="730" y="12" width="250" height="388" rx="14" fill="url(#dp-zone)" />
      <text x="300" y="34" className="d-m" textAnchor="middle">Think &middot; changes are cheap</text>
      <text x="615" y="34" className="d-m" textAnchor="middle">Make</text>
      <text x="855" y="34" className="d-m" textAnchor="middle">Prove &amp; keep</text>

      <line x1="20" x2="985" y1="46" y2="46" className="d-soft" strokeDasharray="3 7" />
      <text x="20" y="38" className="d-dim d-s">surface</text>

      <path d={path} className="d-glow draw" pathLength={1} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      <line x1="720" x2="860" y1="232" y2="232" className="d-glow" strokeDasharray="2 6" opacity="0.55" />
      <text x="826" y="256" className="d-dim d-s">safety stop</text>

      {nodes.map((n) => (
        <g key={n.n} className="pop" style={{ transitionDelay: `${0.25 + n.n * 0.18}s` }}>
          <circle cx={n.x} cy={n.y} r="19" className="d-node" />
          <text x={n.x} y={n.y + 5.5} textAnchor="middle" className="d-num">
            {n.n}
          </text>
          {n.side === 'dl' && (
            <>
              <text x={n.x - 6} y={n.y + 44} textAnchor="end" className="d-t">{n.name}</text>
              <text x={n.x - 6} y={n.y + 61} textAnchor="end" className="d-dim d-s">{n.sub}</text>
            </>
          )}
          {n.side === 'ur' && (
            <>
              <text x={n.x + 4} y={n.y + 46} textAnchor="start" className="d-t">{n.name}</text>
              <text x={n.x + 4} y={n.y + 63} textAnchor="start" className="d-dim d-s">{n.sub}</text>
            </>
          )}
          {n.side === 'bottom' && (
            <>
              <text x={n.x} y={n.y - 32} textAnchor="middle" className="d-t">{n.name}</text>
              <text x={n.x} y={n.y + 44} textAnchor="middle" className="d-dim d-s">bottom time</text>
            </>
          )}
        </g>
      ))}
    </svg>
  )
}

export function CostOfChange() {
  const xs = [100, 220, 340, 460, 580, 700, 820]
  const names = ['Diligence', 'Specs', 'Wireframes', 'Mockups', 'Build', 'QA', 'Support']
  const curve = smooth([
    [70, 292],
    [160, 288],
    [280, 276],
    [400, 250],
    [520, 200],
    [640, 128],
    [760, 70],
    [880, 40],
    [960, 28],
  ])
  const area = `${curve} L960 310 L70 310 Z`
  return (
    <svg viewBox="0 0 1000 380" role="img" aria-label="A chart showing that the cost of changing your mind rises steeply as a project moves from diligence to build.">
      <defs>
        <linearGradient id="coc-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f3ecdd" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f3ecdd" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="70" x2="70" y1="20" y2="310" className="d-soft" />
      <line x1="70" x2="970" y1="310" y2="310" className="d-soft" />
      <text x="12" y="165" className="d-dim d-s" transform="rotate(-90 12 165)" textAnchor="middle">cost of changing your mind</text>
      <path d={area} fill="url(#coc-fill)" className="fade" />
      <path d={curve} className="d-glow draw" pathLength={1} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {xs.map((x, i) => (
        <g key={x}>
          <line x1={x} x2={x} y1="306" y2="314" className="d-stroke" />
          <text x={x} y="340" textAnchor="middle" className={i === 4 ? 'd-t' : 'd-dim d-s'}>
            {names[i]}
          </text>
        </g>
      ))}

      <g className="pop" style={{ transitionDelay: '0.9s' }}>
        <circle cx="100" cy="289" r="7" className="d-node" />
        <text x="100" y="262" className="d-t" textAnchor="start">Where we begin</text>
        <text x="100" y="244" className="d-dim d-s" textAnchor="start">a change costs a conversation</text>
      </g>
      <g className="pop" style={{ transitionDelay: '1.3s' }}>
        <circle cx="580" cy="165" r="7" className="d-node d-node--warn" />
        <text x="556" y="150" className="d-t" textAnchor="end">Where many projects begin</text>
        <text x="556" y="132" className="d-dim d-s" textAnchor="end">a change costs days of rework</text>
      </g>
    </svg>
  )
}

export function DiscoveryMap() {
  const cx = 280
  const cy = 190
  const items = [
    { t: 'Stakeholders', s: 'what success means', a: -90 },
    { t: 'Users', s: 'how they cope today', a: -30 },
    { t: 'Data', s: 'analytics and search', a: 30 },
    { t: 'Competitors', s: 'what is expected', a: 90 },
    { t: 'Systems', s: 'stack and integrations', a: 150 },
    { t: 'Constraints', s: 'budget, law, time', a: 210 },
  ].map((i) => {
    const r = (i.a * Math.PI) / 180
    return { ...i, x: cx + 190 * Math.cos(r), y: cy + 132 * Math.sin(r) }
  })
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A hub and spoke diagram: stakeholders, users, data, competitors, systems and constraints all feed into one brief.">
      <ellipse cx={cx} cy={cy} rx="190" ry="132" className="d-soft" strokeDasharray="2 7" fill="none" />
      {items.map((i, k) => (
        <line key={i.t} x1={cx} y1={cy} x2={i.x} y2={i.y} className="d-glow draw" pathLength={1} strokeWidth="1.2" opacity="0.7" style={{ transitionDelay: `${k * 120}ms` }} />
      ))}
      <circle cx={cx} cy={cy} r="52" fill="#07283b" />
      <circle cx={cx} cy={cy} r="52" className="d-hub" />
      <text x={cx} y={cy - 3} textAnchor="middle" className="d-t d-big">The brief</text>
      <text x={cx} y={cy + 16} textAnchor="middle" className="d-dim d-s">what is true</text>
      {items.map((i, k) => (
        <g key={i.t} className="pop" style={{ transitionDelay: `${0.2 + k * 0.12}s` }}>
          <rect x={i.x - 84} y={i.y - 25} width="168" height="50" rx="12" fill="#07283b" />
          <rect x={i.x - 84} y={i.y - 25} width="168" height="50" rx="12" className="d-box" />
          <text x={i.x} y={i.y - 3} textAnchor="middle" className="d-t">{i.t}</text>
          <text x={i.x} y={i.y + 14} textAnchor="middle" className="d-dim d-s">{i.s}</text>
        </g>
      ))}
    </svg>
  )
}

export function SpecDiagram() {
  const l1 = [
    { t: 'Orders', y: 69.5, kids: ['Detail', 'Refund'] },
    { t: 'Account', y: 179.5, kids: ['Billing', 'Profile'] },
    { t: 'Help', y: 289.5, kids: ['FAQ', 'Contact'] },
  ]
  const rows = [25, 80, 135, 190, 245, 300]
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A sitemap tree on the left and a sample functional spec card with acceptance criteria on the right.">
      <defs>
        <Arrow id="sp-arrow" />
      </defs>
      <text x="10" y="14" className="d-m">Structure</text>
      <g transform="translate(0 14)">
        {l1.map((a, i) => (
          <g key={a.t}>
            <path d={`M86 179.5 C 100 179.5, 96 ${a.y}, 106 ${a.y}`} className="d-stroke draw" pathLength={1} fill="none" style={{ transitionDelay: `${i * 100}ms` }} />
            {a.kids.map((k, j) => {
              const ry = rows[i * 2 + j] + 17
              return (
                <g key={k}>
                  <path d={`M182 ${a.y} C 196 ${a.y}, 190 ${ry}, 200 ${ry}`} className="d-stroke draw" pathLength={1} fill="none" style={{ transitionDelay: `${200 + i * 100}ms` }} />
                  <rect x="200" y={ry - 17} width="76" height="34" rx="9" className="d-box" />
                  <text x="238" y={ry + 4.5} textAnchor="middle" className="d-t d-sm">{k}</text>
                </g>
              )
            })}
            <rect x="106" y={a.y - 17} width="76" height="34" rx="9" className="d-box d-box--hi" />
            <text x="144" y={a.y + 4.5} textAnchor="middle" className="d-t d-sm">{a.t}</text>
          </g>
        ))}
        <rect x="10" y="162.5" width="76" height="34" rx="9" className="d-box d-box--hi" />
        <text x="48" y="183.5" textAnchor="middle" className="d-t d-sm">Portal</text>
      </g>

      <g className="pop" style={{ transitionDelay: '0.4s' }}>
        <text x="300" y="14" className="d-m">Behaviour</text>
        <rect x="300" y="28" width="250" height="330" rx="16" className="d-box" />
        <text x="318" y="58" className="d-m d-sm">FS-014</text>
        <rect x="486" y="43" width="48" height="22" rx="11" className="d-chip" />
        <text x="510" y="58" textAnchor="middle" className="d-chip-t">MUST</text>
        <text x="318" y="90" className="d-t d-lg">Reset password</text>

        <text x="318" y="124" className="d-t d-sm"><tspan className="d-kw">Given</tspan> a visitor who forgot</text>
        <text x="318" y="142" className="d-t d-sm">their password</text>
        <text x="318" y="170" className="d-t d-sm"><tspan className="d-kw">When</tspan> they ask for a reset link</text>
        <text x="318" y="198" className="d-t d-sm"><tspan className="d-kw">Then</tspan> an email with a one-time</text>
        <text x="318" y="216" className="d-t d-sm">link arrives</text>

        <line x1="318" x2="532" y1="236" y2="236" className="d-soft" />
        <text x="318" y="258" className="d-m d-sm">Accept when</text>
        {['The link works once only', 'Unknown emails get no hint', 'Works with a screen reader'].map((t, i) => (
          <g key={t}>
            <rect x="318" y={270 + i * 24} width="14" height="14" rx="4" className="d-check" />
            <path d={`M321 ${277 + i * 24} l3 3 l5 -6`} className="d-glow" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="342" y={282 + i * 24} className="d-t d-sm">{t}</text>
          </g>
        ))}
        <text x="318" y="348" className="d-dim d-s">edge cases: expired, reused</text>
      </g>
    </svg>
  )
}

export function WireframeDiagram() {
  const screens = [15, 205, 395]
  const g = 'd-wire'
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="Three low-fidelity wireframe screens, a home page, a list page and a form, linked by arrows with numbered notes beneath.">
      <defs>
        <Arrow id="wf-arrow" />
      </defs>
      {screens.map((x, i) => (
        <g key={x} className="pop" style={{ transitionDelay: `${i * 0.18}s` }}>
          <rect x={x} y="12" width="150" height="262" rx="12" className="d-box" />
          <rect x={x + 10} y="22" width="130" height="10" rx="3" className={g} />
          <circle cx={x + 134} cy="27" r="2.5" className="d-fill-dim" />
          <circle cx={x + 126} cy="27" r="2.5" className="d-fill-dim" />
        </g>
      ))}

      <g className={g}>
        <rect x="25" y="42" width="130" height="78" rx="6" />
        <line x1="25" y1="42" x2="155" y2="120" className="d-soft" />
        <line x1="155" y1="42" x2="25" y2="120" className="d-soft" />
        <rect x="25" y="130" width="96" height="9" rx="3" className="d-fill-dim" stroke="none" />
        <rect x="25" y="145" width="70" height="6" rx="3" className="d-fill-faint" stroke="none" />
        <rect x="25" y="162" width="58" height="20" rx="10" className="d-fill-glow" stroke="none" />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={25 + k * 45} y="198" width="40" height="52" rx="6" />
        ))}
      </g>

      <g className={g}>
        <rect x="215" y="42" width="130" height="18" rx="9" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <rect x="215" y={72 + k * 48} width="36" height="38" rx="6" />
            <rect x="260" y={76 + k * 48} width="76" height="8" rx="3" className="d-fill-dim" stroke="none" />
            <rect x="260" y={92 + k * 48} width="52" height="6" rx="3" className="d-fill-faint" stroke="none" />
          </g>
        ))}
      </g>

      <g className={g}>
        <rect x="405" y="44" width="80" height="11" rx="3" className="d-fill-dim" stroke="none" />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <rect x="405" y={72 + k * 52} width="52" height="6" rx="3" className="d-fill-faint" stroke="none" />
            <rect x="405" y={84 + k * 52} width="130" height="28" rx="6" />
          </g>
        ))}
        <rect x="405" y="234" width="130" height="26" rx="13" className="d-fill-glow" stroke="none" />
      </g>

      <g className="d-glow-ink">
        <path d="M168 144 C 184 144, 188 152, 204 152" className="d-glow" fill="none" markerEnd="url(#wf-arrow)" strokeDasharray="3 4" />
        <path d="M358 144 C 374 144, 378 152, 394 152" className="d-glow" fill="none" markerEnd="url(#wf-arrow)" strokeDasharray="3 4" />
      </g>

      {[
        { n: 1, x: 172, y: 172 },
        { n: 2, x: 70, y: 192 },
        { n: 3, x: 470, y: 232 },
      ].map((a) => (
        <g key={a.n} className="pop" style={{ transitionDelay: `${0.6 + a.n * 0.15}s` }}>
          <circle cx={a.x} cy={a.y} r="10" className="d-node" />
          <text x={a.x} y={a.y + 4} textAnchor="middle" className="d-num d-sm">{a.n}</text>
        </g>
      ))}

      {[
        'One clear primary action per screen',
        'Proof before the ask',
        'The fewest fields we can get away with',
      ].map((t, i) => (
        <g key={t}>
          <circle cx="24" cy={308 + i * 24} r="9" className="d-node" />
          <text x="24" y={312 + i * 24} textAnchor="middle" className="d-num d-sm">{i + 1}</text>
          <text x="44" y={312 + i * 24} className="d-t d-sm">{t}</text>
        </g>
      ))}
    </svg>
  )
}

export function MockupDiagram() {
  const swatches = [
    { c: '#f3ecdd', n: 'Glow' },
    { c: '#1fa3bf', n: 'Reef' },
    { c: '#0a4e69', n: 'Twilight' },
    { c: '#041a2b', n: 'Midnight' },
    { c: '#e9f8fa', n: 'Foam' },
  ]
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A finished interface design on the left, with its colour palette, type and button states on the right.">
      <defs>
        <linearGradient id="mk-bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1fa3bf" />
          <stop offset="0.55" stopColor="#0a4e69" />
          <stop offset="1" stopColor="#041a2b" />
        </linearGradient>
        <clipPath id="mk-clip">
          <rect x="10" y="12" width="300" height="350" rx="18" />
        </clipPath>
      </defs>
      <g className="pop">
        <rect x="10" y="12" width="300" height="350" rx="18" fill="url(#mk-bg)" />
        <g clipPath="url(#mk-clip)">
          <ellipse cx="210" cy="-10" rx="150" ry="90" fill="#f3ecdd" opacity="0.14" />
          <path d="M10 330 C 90 300, 150 350, 310 310 L310 362 L10 362 Z" fill="#02090f" opacity="0.35" />
        </g>
        <path d="M30 40 l12 -3 l-4 9 z" fill="#e9f8fa" />
        <text x="50" y="49" className="d-t d-sm">Speedy Manta</text>
        <rect x="214" y="35" width="76" height="22" rx="11" fill="#f3ecdd" />
        <text x="252" y="50" textAnchor="middle" className="d-ink d-sm">Start</text>
        <text x="30" y="124" className="mk-h">Built to be</text>
        <text x="30" y="156" className="mk-h">found.</text>
        <text x="30" y="184" className="d-dim d-sm">Fast pages that say one thing well.</text>
        <rect x="30" y="202" width="112" height="34" rx="17" fill="#f3ecdd" />
        <text x="86" y="224" textAnchor="middle" className="d-ink d-sm">Get started</text>
        <rect x="150" y="202" width="104" height="34" rx="17" fill="none" stroke="#e9f8fa" strokeOpacity="0.5" />
        <text x="202" y="224" textAnchor="middle" className="d-t d-sm">See how</text>
        <rect x="30" y="262" width="260" height="76" rx="14" fill="#02090f" fillOpacity="0.45" stroke="#e9f8fa" strokeOpacity="0.2" />
        <text x="46" y="288" className="d-dim d-s">Visitors this month</text>
        <text x="46" y="316" className="d-t d-lg">12,480</text>
        <path d="M150 322 L174 306 L198 312 L222 292 L246 298 L274 276" className="d-glow draw" pathLength={1} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <text x="336" y="26" className="d-m">Colour</text>
      {swatches.map((s, i) => (
        <g key={s.n} className="pop" style={{ transitionDelay: `${0.2 + i * 0.08}s` }}>
          <rect x={336 + i * 43} y="36" width="36" height="36" rx="10" fill={s.c} stroke="#e9f8fa" strokeOpacity="0.3" />
        </g>
      ))}
      <text x="336" y="92" className="d-dim d-s">contrast-checked pairs</text>

      <text x="336" y="132" className="d-m">Type</text>
      <text x="336" y="176" className="mk-aa">Aa</text>
      <text x="410" y="152" className="d-t">Display and body</text>
      <text x="410" y="170" className="d-dim d-s">one family</text>

      <text x="336" y="214" className="d-m">States</text>
      {[
        { t: 'Default', f: 'rgba(243, 236, 221,1)', c: '#031a24', o: 1 },
        { t: 'Hover', f: '#e9f8fa', c: '#031a24', o: 1 },
        { t: 'Focus', f: 'rgba(243, 236, 221,1)', c: '#031a24', o: 1, ring: true },
        { t: 'Disabled', f: 'rgba(233,248,250,0.18)', c: 'rgba(233,248,250,0.5)', o: 1 },
      ].map((b, i) => (
        <g key={b.t}>
          {b.ring && <rect x={336 + (i % 2) * 108 - 3} y={224 + Math.floor(i / 2) * 36 - 3} width="100" height="32" rx="16" fill="none" stroke="#f3ecdd" strokeWidth="1.6" strokeDasharray="3 3" />}
          <rect x={336 + (i % 2) * 108} y={226 + Math.floor(i / 2) * 36} width="94" height="28" rx="14" fill={b.f} />
          <text x={336 + (i % 2) * 108 + 47} y={244 + Math.floor(i / 2) * 36} textAnchor="middle" fill={b.c} className="d-sm">{b.t}</text>
        </g>
      ))}

      <text x="336" y="316" className="d-m">Space</text>
      {[4, 8, 16, 24, 32].map((s, i) => (
        <rect key={s} x={336 + i * 44} y={346 - s} width="30" height={s} rx="3" className="d-fill-glow" opacity={0.35 + i * 0.13} />
      ))}
    </svg>
  )
}

export function BuildPipeline() {
  const W = 160
  const H = 58
  const nodes = [
    { t: 'Plan the slice', s: 'end to end', x: 10, y: 24 },
    { t: 'Build it', s: 'tests alongside', x: 200, y: 24 },
    { t: 'Pull request', s: 'small, readable', x: 390, y: 24 },
    { t: 'Review', s: 'fresh eyes', x: 390, y: 142 },
    { t: 'Automated checks', s: 'tests and speed', x: 200, y: 142 },
    { t: 'Live preview', s: 'click it yourself', x: 10, y: 142 },
    { t: 'Ship', s: 'safe, reversible', x: 10, y: 260 },
    { t: 'Demo to you', s: 'feedback early', x: 200, y: 260 },
    { t: 'Next slice', s: 'sharper each time', x: 390, y: 260 },
  ]
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A delivery pipeline: plan, build, pull request, review, automated checks, live preview, ship, demo, then the next slice.">
      <defs>
        <Arrow id="bp-arrow" />
      </defs>
      <g className="d-glow-ink">
        <path d="M172 53 H198" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M362 53 H388" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M470 84 V140" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M388 171 H364" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M198 171 H174" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M90 202 V258" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M172 289 H198" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
        <path d="M362 289 H388" className="d-glow" fill="none" markerEnd="url(#bp-arrow)" />
      </g>
      {nodes.map((n, i) => (
        <g key={n.t} className="pop" style={{ transitionDelay: `${i * 0.1}s` }}>
          <rect x={n.x} y={n.y} width={W} height={H} rx="12" className={i === 5 || i === 7 ? 'd-box d-box--hi' : 'd-box'} />
          <text x={n.x + 14} y={n.y + 26} className="d-t d-sm2">{n.t}</text>
          <text x={n.x + 14} y={n.y + 44} className="d-dim d-s">{n.s}</text>
        </g>
      ))}
      <text x="10" y="360" className="d-m">Small loops &middot; every loop ends with something you can use</text>
    </svg>
  )
}

export function QaMatrix() {
  const cols = ['Layout', 'Forms', 'Speed', 'A11y']
  const rows = ['Chrome', 'Safari', 'Firefox', 'iOS', 'Android']
  const rings = [
    { t: 'Performance', x: 400, y: 70 },
    { t: 'Accessibility', x: 500, y: 70 },
    { t: 'Best practice', x: 400, y: 170 },
    { t: 'SEO', x: 500, y: 170 },
  ]
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A test matrix of browsers and devices against layout, forms, speed and accessibility, with four quality checks beside it.">
      <text x="10" y="16" className="d-m">Every device, every journey</text>
      {cols.map((c, i) => (
        <text key={c} x={112 + i * 56} y="52" textAnchor="middle" className="d-dim d-s">{c}</text>
      ))}
      {rows.map((r, ri) => (
        <g key={r}>
          <text x="10" y={88 + ri * 40} className="d-t d-sm">{r}</text>
          <line x1="10" x2="330" y1={100 + ri * 40} y2={100 + ri * 40} className="d-soft" />
          {cols.map((c, ci) => (
            <g key={c} className="pop" style={{ transitionDelay: `${(ri * 4 + ci) * 0.045}s` }}>
              <circle cx={112 + ci * 56} cy={84 + ri * 40} r="11" className="d-check-dot" />
              <path d={`M${107 + ci * 56} ${84 + ri * 40} l3.5 3.5 l7 -8`} className="d-glow" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>
      ))}

      <text x="372" y="16" className="d-m">Quality gates</text>
      {rings.map((r, i) => (
        <g key={r.t} className="pop" style={{ transitionDelay: `${0.3 + i * 0.12}s` }}>
          <circle cx={r.x} cy={r.y} r="34" className="d-ring-bg" />
          <circle cx={r.x} cy={r.y} r="34" className="d-ring draw" pathLength={1} transform={`rotate(-90 ${r.x} ${r.y})`} style={{ transitionDelay: `${i * 150}ms` }} />
          <path d={`M${r.x - 9} ${r.y + 1} l7 7 l13 -15`} className="d-glow" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x={r.x} y={r.y + 56} textAnchor="middle" className="d-dim d-s">{r.t}</text>
        </g>
      ))}

      <rect x="10" y="304" width="540" height="62" rx="14" className="d-box d-box--hi" />
      <text x="30" y="332" className="d-m">Safety stop</text>
      <text x="30" y="352" className="d-t d-sm">Nothing ships until the list is clear, or we have told you exactly what is not.</text>
    </svg>
  )
}

export function SupportLoop() {
  const cx = 280
  const cy = 150
  const R = 104
  const pts = [
    { t: 'Watch', s: 'uptime, errors, security', a: -90 },
    { t: 'Measure', s: 'what people actually do', a: 0 },
    { t: 'Improve', s: 'small, steady changes', a: 90 },
    { t: 'Ship', s: 'calmly, with a rollback', a: 180 },
  ].map((p) => {
    const r = (p.a * Math.PI) / 180
    return { ...p, x: cx + R * 1.55 * Math.cos(r), y: cy + R * Math.sin(r) }
  })
  const arc = (i: number) => {
    const a = pts[i]
    const b = pts[(i + 1) % 4]
    return `M${a.x} ${a.y} A ${R * 1.55} ${R} 0 0 1 ${b.x} ${b.y}`
  }
  const when = [
    { t: 'Launch', x: 60 },
    { t: 'Week 1', x: 200 },
    { t: 'Month 1', x: 360 },
    { t: 'Ongoing', x: 500 },
  ]
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A continuous loop of watching, measuring, improving and shipping, with a timeline from launch to ongoing care beneath.">
      <defs>
        <Arrow id="sl-arrow" />
      </defs>
      <ellipse cx={cx} cy={cy} rx={R * 1.55} ry={R} className="d-soft" fill="none" />
      <g className="d-glow-ink">
        {pts.map((_, i) => (
          <path key={i} d={arc(i)} className="d-glow flow" fill="none" strokeDasharray="5 7" strokeWidth="1.6" opacity="0.75" />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="46" className="d-hub" />
      <text x={cx} y={cy - 2} textAnchor="middle" className="d-t d-sm2">Always on</text>
      <text x={cx} y={cy + 16} textAnchor="middle" className="d-dim d-s">not a handover</text>
      {pts.map((p, i) => (
        <g key={p.t} className="pop" style={{ transitionDelay: `${i * 0.15}s` }}>
          <rect x={p.x - 95} y={p.y - 25} width="190" height="50" rx="14" fill="#07283b" />
          <rect x={p.x - 95} y={p.y - 25} width="190" height="50" rx="14" className="d-box d-box--hi" />
          <text x={p.x} y={p.y - 3} textAnchor="middle" className="d-t">{p.t}</text>
          <text x={p.x} y={p.y + 14} textAnchor="middle" className="d-dim d-s">{p.s}</text>
        </g>
      ))}

      <line x1="40" x2="520" y1="340" y2="340" className="d-stroke" />
      <line x1="500" x2="540" y1="340" y2="340" className="d-glow" strokeDasharray="3 5" markerEnd="url(#sl-arrow)" />
      {when.map((w, i) => (
        <g key={w.t}>
          <circle cx={w.x} cy="340" r="6" className={i === 3 ? 'd-node' : 'd-node d-node--sm'} />
          <text x={w.x} y="366" textAnchor="middle" className={i === 3 ? 'd-t d-sm' : 'd-dim d-s'}>{w.t}</text>
        </g>
      ))}
    </svg>
  )
}
