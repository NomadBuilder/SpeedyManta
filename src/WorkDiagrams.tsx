/** Visuals for the CVH case study — HTML/CSS diagrams, not marketing fluff. */

export function HostingBeforeAfter() {
  return (
    <figure className="wdiag wdiag--split reveal" aria-label="Before: two prior hosts. After: CVH Azure.">
      <div className="wdiag__pane">
        <p className="wdiag__label">Before</p>
        <div className="wdiag__host">
          <p className="wdiag__host-name">Prior host A</p>
          <ul>
            <li>Healing Quilt / Saluting Service</li>
            <li>Umbraco 8 estate</li>
            <li>Ask a Professional</li>
          </ul>
        </div>
        <div className="wdiag__host">
          <p className="wdiag__host-name">Prior host B</p>
          <ul>
            <li>Virtual Hospice / Portail</li>
            <li>Living My Culture</li>
            <li>Caring Together</li>
            <li>Staff CMS + stage</li>
          </ul>
        </div>
        <p className="wdiag__note">DNS via middlemen · fuzzy ownership · vendor boxes</p>
      </div>
      <div className="wdiag__arrow" aria-hidden="true">
        <span />
      </div>
      <div className="wdiag__pane wdiag__pane--after">
        <p className="wdiag__label">After</p>
        <div className="wdiag__azure">
          <p className="wdiag__host-name">CVH Azure · Canada East</p>
          <p className="wdiag__sub">subscription CVH v2 · resource group cvh</p>
          <ul>
            <li>Windows App Service plan</li>
            <li>SQL: cvh-prod · elastic pool</li>
            <li>Same public hostnames</li>
            <li>Source on private GitHub</li>
          </ul>
        </div>
        <p className="wdiag__note">CVH-controlled DNS · Speedy Manta on requests@</p>
      </div>
    </figure>
  )
}

export function CutoverTimeline() {
  const beats = [
    {
      when: 'Aug 2026',
      title: 'Host A cutovers',
      detail: 'Quilts, Umbraco 8, AAP → App Services. Shared login cookie kept intact.',
    },
    {
      when: 'Aug–Sep',
      title: 'Host B lifts',
      detail: 'VH, CMS, LMC, Caring Together built on Azure; parity checked while DNS still on the old IP.',
    },
    {
      when: '4 Oct 2026',
      title: 'Legacy VH hung',
      detail: 'Prior-host Virtual Hospice / Portail stopped returning HTTP. Azure copy was already healthy.',
    },
    {
      when: 'After 4 Oct',
      title: 'Public DNS to Azure',
      detail: 'VH + Portail flipped carefully; CMS/stage kept off the wrong app; Learning Hub left alone.',
    },
  ]

  return (
    <ol className="wtime reveal" aria-label="Migration timeline">
      {beats.map((b) => (
        <li key={b.when}>
          <p className="wtime__when">{b.when}</p>
          <h3>{b.title}</h3>
          <p>{b.detail}</p>
        </li>
      ))}
    </ol>
  )
}

export function StackMap() {
  const rows = [
    {
      layer: 'Edge',
      now: 'Webnames DNS → Azure VIP / App Service hostnames',
      note: 'Public URLs unchanged',
    },
    {
      layer: 'Apps',
      now: 'Windows App Service (cvh plan) + Linux plan for search / U17 stage',
      note: 'S3 × 2 working rule (Dec 2026)',
    },
    {
      layer: 'Data',
      now: 'Azure SQL cvh-prod.database.windows.net · elastic pool ep01',
      note: 'Sized up Aug 2026; restores from handoff bak/bacpac',
    },
    {
      layer: 'CMS / content',
      now: 'Umbraco 8 · classic VH channel file · Visual WebGui CMS',
      note: 'U17 rebuilds = separate stream',
    },
    {
      layer: 'Learning',
      now: 'Moodle VM + MySQL Flexible Server',
      note: 'Already on Azure; not a host-A/B lift',
    },
  ]

  return (
    <div className="wstack reveal" role="table" aria-label="Target stack">
      <div className="wstack__head" role="row">
        <span role="columnheader">Layer</span>
        <span role="columnheader">On CVH Azure</span>
        <span role="columnheader">Note</span>
      </div>
      {rows.map((r) => (
        <div className="wstack__row" role="row" key={r.layer}>
          <span role="cell" className="wstack__layer">
            {r.layer}
          </span>
          <span role="cell">{r.now}</span>
          <span role="cell" className="wstack__note">
            {r.note}
          </span>
        </div>
      ))}
    </div>
  )
}

export function StreamsSplit() {
  return (
    <figure className="wstreams reveal" aria-label="Migration versus rebuild streams">
      <div>
        <p className="wdiag__label">This case study</p>
        <h3>Hosting migration</h3>
        <ul>
          <li>Lift + parity + DNS cutover</li>
          <li>App Service / SQL / blobs</li>
          <li>Keep public hostnames</li>
          <li>Ops board + mailbox</li>
        </ul>
        <p className="wstreams__status">Done for the public estate named here</p>
      </div>
      <div>
        <p className="wdiag__label">Later streams</p>
        <h3>Product rebuilds</h3>
        <ul>
          <li>Umbraco 17 (LMC, LOL, new VH)</li>
          <li>Moodle / MySQL 8</li>
          <li>Search (Azure AI Search)</li>
          <li>Course → page fold-ins</li>
        </ul>
        <p className="wstreams__status">Not claimed as finished here</p>
      </div>
    </figure>
  )
}

export function OutageSequence() {
  const steps = [
    { n: '01', title: 'Hang', copy: 'Prior-host VH + Portail: TCP/TLS up, HTTP hung. Other sites on that IP still answered.' },
    { n: '02', title: 'Warm spare', copy: 'Azure App Service copy already served 200. DNS had not pointed at it yet.' },
    { n: '03', title: 'Cutover', copy: 'Point public VH/Portail at Azure. Do not let cms/stage follow the apex. Leave mail + Learning Hub.' },
  ]
  return (
    <ol className="wseq reveal" aria-label="October cutover sequence">
      {steps.map((s) => (
        <li key={s.n}>
          <span className="wseq__n">{s.n}</span>
          <h3>{s.title}</h3>
          <p>{s.copy}</p>
        </li>
      ))}
    </ol>
  )
}
