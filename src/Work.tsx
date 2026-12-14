import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'
import {
  CutoverTimeline,
  HostingBeforeAfter,
  OutageSequence,
  StackMap,
  StreamsSplit,
} from './WorkDiagrams'

const apps = [
  { name: 'cvh-healingquilt', sites: 'healingquilt.ca · Saluting Service EN/FR', stack: 'React + .NET API · SQL + blobs' },
  { name: 'cvh-umbraco8', sites: 'About Grief · LeDeuil · Shaped by Service · 2SLGBTQ+ · MAiD', stack: 'Umbraco 8.18 · .NET Framework / IIS' },
  { name: 'cvh-aap', sites: 'aap.virtualhospice.ca (+ legacy hostname)', stack: '.NET 6 · shared login with Umbraco' },
  { name: 'cvh-virtualhospice', sites: 'virtualhospice.ca · portailpalliatif.ca', stack: 'Classic ASP.NET · channel-file publish' },
  { name: 'cvh-vh-cms', sites: 'cms.virtualhospice.ca', stack: 'Visual WebGui · Edge IE mode' },
  { name: 'cvh-lmc-u7', sites: 'livingmyculture.ca', stack: 'Umbraco 7 lift (U17 = later stream)' },
  { name: 'cvh-caringtogether', sites: 'caringtogether.life · soignonsensemble.ca', stack: 'Umbraco 8.11 · /fr on same app' },
]

function Work() {
  useReveal()
  useDescent('a', 160)

  return (
    <div className="site site--work">
      <OceanLayers />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav page="work" />

      <main id="main">
        <section className="whero" id="top" aria-labelledby="whero-title">
          <div className="wrap">
            <h1 id="whero-title" className="reveal">
              Canadian Virtual Hospice
            </h1>
            <p className="whero__thesis reveal">Owned infrastructure. Same front door.</p>
            <p className="whero__lede reveal">
              Speedy Manta moved a bilingual multi-site estate off two prior hosts onto CVH’s Azure subscription—App
              Service, SQL, DNS under CVH control—without renaming the public domains.
            </p>
            <dl className="whero__meta reveal">
              <div>
                <dt>Client</dt>
                <dd>Canadian Virtual Hospice</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>Azure lift + cutover + ops</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>Canada East</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="work-sec" id="map" aria-labelledby="map-title">
          <div className="wrap">
            <Band m={80} label="Sunlight" note="The shape of the problem." />
            <h2 id="map-title" className="reveal">
              Two hosts → one Azure estate
            </h2>
            <HostingBeforeAfter />
          </div>
        </section>

        <section className="work-sec" id="timeline" aria-labelledby="timeline-title">
          <div className="wrap">
            <Band m={400} label="Twilight" note="Lift before flip." />
            <h2 id="timeline-title" className="reveal">
              Cutover timeline
            </h2>
            <CutoverTimeline />
          </div>
        </section>

        <section className="work-sec work-sec--accent" id="moment" aria-labelledby="moment-title">
          <div className="wrap">
            <Band m={900} label="Still descending" note="Why warm spare mattered." />
            <h2 id="moment-title" className="reveal">
              4 October 2026
            </h2>
            <p className="work-lede reveal">
              Prior-host Virtual Hospice and Portail stopped returning HTTP. The Azure copy was already up. DNS had not
              pointed at it yet—so the outage became the cutover plan, not a rebuild under fire.
            </p>
            <OutageSequence />
          </div>
        </section>

        <section className="work-sec" id="stack" aria-labelledby="stack-title">
          <div className="wrap">
            <Band m={1500} label="Midnight" note="What runs where." />
            <h2 id="stack-title" className="reveal">
              Target stack
            </h2>
            <StackMap />
          </div>
        </section>

        <section className="work-sec" id="apps" aria-labelledby="apps-title">
          <div className="wrap">
            <Band m={2200} label="Midnight" note="App Service inventory." />
            <h2 id="apps-title" className="reveal">
              Apps Speedy Manta put on the wire
            </h2>
            <div className="wapps reveal" role="table" aria-label="Migrated and related apps">
              <div className="wapps__head" role="row">
                <span role="columnheader">App</span>
                <span role="columnheader">Public surface</span>
                <span role="columnheader">Stack</span>
              </div>
              {apps.map((a) => (
                <div className="wapps__row" role="row" key={a.name}>
                  <span role="cell" className="wapps__name">
                    {a.name}
                  </span>
                  <span role="cell">{a.sites}</span>
                  <span role="cell" className="wapps__stack">
                    {a.stack}
                  </span>
                </div>
              ))}
            </div>
            <p className="work-footnote reveal">
              Already on CVH Azure before this move: Living Out Loud, Care Hub, Learning Hub, Tag Editor. Left alone on
              purpose: YouthGrief (WordPress).
            </p>
          </div>
        </section>

        <section className="work-sec" id="streams" aria-labelledby="streams-title">
          <div className="wrap">
            <Band m={3200} label="Still descending" note="Do not confuse the streams." />
            <h2 id="streams-title" className="reveal">
              Migration ≠ rebuild
            </h2>
            <StreamsSplit />
          </div>
        </section>

        <section className="work-sec" id="ops" aria-labelledby="ops-title">
          <div className="wrap">
            <Band m={4000} label="The abyss begins" note="After cutover." />
            <h2 id="ops-title" className="reveal">
              What stayed after the flip
            </h2>
            <ul className="work-results">
              <li className="reveal">
                <h3>Source and requests</h3>
                <p>
                  Private GitHub under NomadBuilder, day-to-day board on cvh-work, Speedy Manta on{' '}
                  <span className="work-mono">requests@speedymanta.com</span>.
                </p>
              </li>
              <li className="reveal" style={{ transitionDelay: '60ms' }}>
                <h3>Legacy realities we documented</h3>
                <p>
                  Classic VH publishes a BinaryFormatter channel file (restart to pick up edits). CMS needed IE-mode
                  fixes on Azure. Umbraco media sync after the Aug cutover. Hostname exit toward{' '}
                  <span className="work-mono">content.virtualhospice.ca</span> /{' '}
                  <span className="work-mono">aap.virtualhospice.ca</span>.
                </p>
              </li>
              <li className="reveal" style={{ transitionDelay: '120ms' }}>
                <h3>Still open (not claimed done)</h3>
                <p>
                  Prior hosts fully decommissioned, staff UAT checkbox, production Moodle MySQL 8, Umbraco 17
                  replacements for LMC / LOL / new Virtual Hospice.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Need a stack you actually own?
            </h2>
            <p className="reveal">
              Nonprofits, healthcare, social good—if your sites are stuck on a vendor host, or you need a careful move
              to cloud you control, tell us what you are carrying.
            </p>
            <div className="hero__actions reveal">
              <a className="btn btn--glow" href="/#contact">
                Start a project
              </a>
              <a className="btn btn--outline" href="/process/">
                See our process
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default Work
