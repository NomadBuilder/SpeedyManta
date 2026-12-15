import './App.css'
import './work.css'
import { OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const constraints = [
  'Bilingual public network',
  'No public URL changes',
  'Multi-vendor, multi-environment estate',
  'Mission-critical uptime',
]

const mosaic = [
  {
    title: 'Public hospice sites',
    copy: 'English and French front doors families and clinicians already use.',
  },
  {
    title: 'Grief & culture programmes',
    copy: 'Programme properties woven into the same network—not side projects on the side.',
  },
  {
    title: 'Clinical tools',
    copy: 'Ask-a-professional and related platforms staff rely on day to day.',
  },
  {
    title: 'Editors & ops',
    copy: 'Content systems and the operational layer underneath the public face.',
  },
]

const approach = [
  {
    title: 'Treat it as one system',
    copy: 'Map every property, dependency, and domain into a single move—so nothing important is left stranded on a prior host.',
  },
  {
    title: 'Keep the front door familiar',
    copy: 'Stand the estate up on cloud CVH controls, prove parity, then cut over. Bookmarks and bilingual URLs stay put.',
  },
  {
    title: 'Stay as the ops partner',
    copy: 'Infrastructure and ongoing support from one studio—so the network is not handed between vendors after go-live.',
  },
]

const outcomes = [
  {
    title: 'Cloud they own',
    copy: 'The palliative and grief web network runs on Azure under CVH control—built for the long term.',
  },
  {
    title: 'A familiar public face',
    copy: 'Same domains people already trusted. The infrastructure changed; the front door did not.',
  },
  {
    title: 'One studio for the stack',
    copy: 'Hosting, web, and support in one place—for a mission that cannot afford a fractured vendor trail.',
  },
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
            <p className="whero__thesis reveal">They own the stack that serves their mission.</p>
            <p className="whero__lede reveal">
              Speedy Manta consolidated their bilingual healthcare web estate onto cloud they control—same public
              URLs, clear ownership, a partner who stays.
            </p>
            <dl className="whero__meta reveal">
              <div>
                <dt>Industry</dt>
                <dd>Healthcare · nonprofit</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>Infrastructure · ops</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>Owned cloud estate</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap">
            <h2 id="challenge-title" className="reveal">
              The problem
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice serves patients, families, and clinicians across a bilingual network—at
                moments when the internet cannot simply be down.
              </p>
              <p>
                That network lived across different vendors and environments. Ownership was hard to see. DNS sat
                outside their control. Nobody had a clean picture of what lived where, or who could change it.
              </p>
            </div>
            <ul className="wconstraints reveal" aria-label="Project constraints">
              {constraints.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work-sec" id="scope" aria-labelledby="scope-title">
          <div className="wrap">
            <h2 id="scope-title" className="reveal">
              What had to move
            </h2>
            <p className="work-intro reveal">
              A dozen-plus properties across the estate—not a single marketing site.
            </p>
            <ul className="wmosaic">
              {mosaic.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 50}ms` }}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work-sec" id="shift" aria-labelledby="shift-title">
          <div className="wrap">
            <h2 id="shift-title" className="reveal">
              The shift
            </h2>
            <figure
              className="wshift reveal"
              aria-label="Before a scattered multi-property estate, after one owned network"
            >
              <div className="wshift__side wshift__side--before">
                <p className="wshift__label">Before</p>
                <p className="wshift__big">Scattered estate</p>
                <p className="wshift__sub">
                  Dozen-plus properties · two prior hosts · mixed environments · ownership fog
                </p>
              </div>
              <div className="wshift__arrow" aria-hidden="true" />
              <div className="wshift__side wshift__side--after">
                <p className="wshift__label">After</p>
                <p className="wshift__big">One owned network</p>
                <p className="wshift__sub">Whole estate on CVH Azure · same public URLs · clear control</p>
              </div>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <h2 id="approach-title" className="reveal">
              How we worked
            </h2>
            <ol className="wdid">
              {approach.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="wdid__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="work-sec work-sec--accent" id="results" aria-labelledby="results-title">
          <div className="wrap">
            <h2 id="results-title" className="reveal">
              The result
            </h2>
            <ul className="wresults">
              {outcomes.map((o, i) => (
                <li className="reveal" key={o.title} style={{ transitionDelay: `${i * 60}ms` }}>
                  <h3>{o.title}</h3>
                  <p>{o.copy}</p>
                </li>
              ))}
            </ul>
            <figure className="wshot reveal">
              <div className="wshot__frame">
                <img
                  src="/work/virtualhospice-home.jpg"
                  alt="Canadian Virtual Hospice homepage—the familiar public front door."
                  width={1200}
                  height={520}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>The familiar public front door—unchanged for visitors.</figcaption>
            </figure>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Sites stuck across vendors you don’t control?
            </h2>
            <p className="reveal">
              We consolidate mission-critical estates onto cloud you own—and stay as the studio that keeps them
              running. Nonprofits, healthcare, and social good are home turf.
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
