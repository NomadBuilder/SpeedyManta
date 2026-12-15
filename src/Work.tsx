import './App.css'
import './work.css'
import { OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const constraints = ['Bilingual', 'Same public URLs', 'Multi-vendor estate', 'Always-on mission']

const mosaic = [
  {
    title: 'Public sites',
    copy: 'English and French front doors people already know.',
  },
  {
    title: 'Programmes',
    copy: 'Grief, culture, and care properties in the same network.',
  },
  {
    title: 'Clinical tools',
    copy: 'Platforms staff use when families need answers.',
  },
  {
    title: 'Editors & ops',
    copy: 'The systems underneath the public face.',
  },
]

const approach = [
  {
    title: 'See the whole network',
    copy: 'Every property and domain treated as one move—nothing left stranded on a prior host.',
  },
  {
    title: 'Change the stack, not the address',
    copy: 'New cloud under CVH control. Same bookmarks. Same bilingual URLs.',
  },
  {
    title: 'Stay after the flip',
    copy: 'Infrastructure and support from one studio—not a handoff to the next vendor.',
  },
]

const outcomes = [
  {
    title: 'Their cloud',
    copy: 'The network runs on Azure CVH owns—ready for the long haul.',
  },
  {
    title: 'Same front door',
    copy: 'Visitors keep the domains they trust. Ownership moved underneath.',
  },
  {
    title: 'One studio',
    copy: 'Hosting, web, and ops together—built for a mission that cannot fragment.',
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
            <p className="whero__mark reveal">Canadian Virtual Hospice</p>
            <h1 id="whero-title" className="reveal">
              They own the stack that serves their mission.
            </h1>
            <p className="whero__lede reveal">
              Speedy Manta brought their bilingual healthcare web estate onto cloud they control—clear ownership,
              familiar URLs, a partner who stays.
            </p>
            <ul className="whero__meta reveal">
              <li>
                <span>Healthcare</span>
                <span aria-hidden="true">·</span>
                <span>Nonprofit</span>
              </li>
              <li>
                <span>Infrastructure</span>
                <span aria-hidden="true">·</span>
                <span>Ops</span>
              </li>
              <li>
                <span>Owned cloud estate</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap">
            <h2 id="challenge-title" className="reveal">
              What was stuck
            </h2>
            <div className="work-prose reveal">
              <p>
                A bilingual network people lean on in hard moments—spread across vendors and environments, with
                ownership hard to see and DNS outside their hands.
              </p>
              <p>They needed the whole estate on cloud they own, without asking the public to learn new addresses.</p>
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
            <p className="work-intro reveal">Dozen-plus properties. Not one marketing site.</p>
            <ul className="wmosaic">
              {mosaic.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 45}ms` }}>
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
              Where it landed
            </h2>
            <figure
              className="wshift reveal"
              aria-label="Before a scattered multi-property estate, after one owned network"
            >
              <div className="wshift__side wshift__side--before">
                <p className="wshift__label">Before</p>
                <p className="wshift__big">Scattered</p>
                <p className="wshift__sub">Dozen-plus properties · two hosts · mixed environments</p>
              </div>
              <div className="wshift__arrow" aria-hidden="true" />
              <div className="wshift__side wshift__side--after">
                <p className="wshift__label">After</p>
                <p className="wshift__big">One network</p>
                <p className="wshift__sub">CVH Azure · same URLs · clear control</p>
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
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 55}ms` }}>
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
              What changed
            </h2>
            <ul className="wresults">
              {outcomes.map((o, i) => (
                <li className="reveal" key={o.title} style={{ transitionDelay: `${i * 55}ms` }}>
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
              <figcaption>Same front door for visitors.</figcaption>
            </figure>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Need a stack you actually own?
            </h2>
            <p className="reveal">
              We bring mission-critical estates onto cloud you control—and stay. Nonprofits, healthcare, social
              good.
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
