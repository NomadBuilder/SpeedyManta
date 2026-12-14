import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const keys = [
  'A bilingual, multi-site healthcare estate on cloud the client owns',
  'Same public URLs—visitors never had to relearn where to go',
  'Infrastructure and ongoing ops from one studio that stays accountable',
]

const capabilities = [
  {
    title: 'Complex estates, one move',
    copy: 'We take multi-site, bilingual networks—public sites, editors, and the systems underneath—and land them on cloud you control.',
  },
  {
    title: 'Continuity by design',
    copy: 'Same domains. Same bookmarks. The infrastructure changes; the people who rely on the sites keep the front door they already trust.',
  },
  {
    title: 'Ownership that sticks',
    copy: 'We build so you hold the keys—hosting, DNS, day-to-day ops—and we stay as the partner who keeps the estate healthy after go-live.',
  },
]

const outcomes = [
  {
    title: 'Cloud they own',
    copy: 'Canadian Virtual Hospice’s palliative and grief web network now runs on Azure under their control—ready for the long term.',
  },
  {
    title: 'A familiar public face',
    copy: 'English and French properties kept the addresses families and clinicians already used. No forced rebrand of the front door.',
  },
  {
    title: 'A studio built for this',
    copy: 'Infrastructure, web, and ongoing support in one place—so mission-critical work does not get handed off between vendors mid-flight.',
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
              Speedy Manta moved a bilingual healthcare web estate onto cloud Canadian Virtual Hospice controls—same
              public URLs, full ownership, and a partner who stays.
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

        <section className="work-sec" id="keys" aria-labelledby="keys-title">
          <div className="wrap">
            <Band m={80} label="Sunlight" note="In short." />
            <h2 id="keys-title" className="reveal">
              The keys
            </h2>
            <ul className="wkeys">
              {keys.map((line, i) => (
                <li className="reveal" key={line} style={{ transitionDelay: `${i * 50}ms` }}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap">
            <Band m={400} label="Twilight" note="The problem." />
            <h2 id="challenge-title" className="reveal">
              The problem
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice is not one website. It is a bilingual network of public sites, programme
                properties, and the editors behind them—serving patients, families, and clinicians who need the
                network to stay up.
              </p>
              <p>
                That estate was spread across different vendors and environments. Ownership was hard to see. DNS sat
                outside their control. Keeping a clear picture of what lived where—and who could change it—was
                nearly impossible.
              </p>
              <p>
                They needed the whole network on cloud they own, with the same public addresses people already
                trust, and one studio accountable for infrastructure and ongoing ops.
              </p>
            </div>
          </div>
        </section>

        <section className="work-sec" id="capabilities" aria-labelledby="capabilities-title">
          <div className="wrap">
            <Band m={1200} label="Midnight" note="How we work." />
            <h2 id="capabilities-title" className="reveal">
              How we worked
            </h2>
            <ol className="wdid">
              {capabilities.map((item, i) => (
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
            <Band m={2800} label="Still descending" note="The outcome." />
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
              <a href="https://www.virtualhospice.ca/" target="_blank" rel="noreferrer">
                <img
                  src="/work/virtualhospice-home.jpg"
                  alt="Homepage of virtualhospice.ca as it appears live today."
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                Live today —{' '}
                <a className="link" href="https://www.virtualhospice.ca/" target="_blank" rel="noreferrer">
                  virtualhospice.ca ↗
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Want a stack you actually own?
            </h2>
            <p className="reveal">
              We help nonprofits, healthcare, and social-good organisations move mission-critical sites onto cloud
              they control—and stay as the team that keeps them running.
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
