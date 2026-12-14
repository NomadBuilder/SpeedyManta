import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const keys = [
  'A multi-site bilingual estate moved onto cloud the organisation owns',
  'Same public URLs—no broken bookmarks, no forced rebrand',
  'Lifted, proven, then cut over—so the mission never went dark',
]

const approach = [
  {
    title: 'Ownership first',
    copy: 'We design moves so the client holds the keys—not another vendor. Control of hosting, DNS, and day-to-day ops is the point of the work.',
  },
  {
    title: 'Continuity over drama',
    copy: 'Families and clinicians keep the same front doors. We stand the new estate up beside the old one, prove it, then flip—quietly.',
  },
  {
    title: 'Partners after the cutover',
    copy: 'Migrations fail in the weeks after DNS. We stay for the messy middle: request board, mailbox, and the details only live traffic reveals.',
  },
]

const outcomes = [
  {
    title: 'Their stack. Their mission.',
    copy: 'A whole palliative and grief web network now runs under CVH’s own Azure—not split across hosts they did not control.',
  },
  {
    title: 'Familiar for every visitor',
    copy: 'English and French sites kept the addresses people already trusted. The infrastructure changed. The front door did not.',
  },
  {
    title: 'Ready when it mattered',
    copy: 'When a prior host went dark on the main site, the Azure copy was already healthy. Cutover was a switch—not a scramble.',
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
              Speedy Manta moved a bilingual healthcare web estate off vendor hosts and onto cloud Canadian Virtual
              Hospice controls—same public URLs, zero drama for the people who rely on it.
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
          <div className="wrap work-narrow">
            <Band m={400} label="Twilight" note="What was at stake." />
            <h2 id="challenge-title" className="reveal">
              The challenge
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice serves patients, families, and clinicians across a bilingual network of
                sites—at moments when the internet cannot simply “be down.”
              </p>
              <p>
                That network sat on hosts someone else controlled. Ownership was fuzzy. Risk was real. They needed a
                careful move to cloud they own—without asking the public to learn new addresses or survive an outage
                mid-crisis.
              </p>
            </div>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1200} label="Midnight" note="How we work." />
            <h2 id="approach-title" className="reveal">
              How we approached it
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
            <Band m={2800} label="Still descending" note="What changed." />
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
              Stuck on a host you don’t control?
            </h2>
            <p className="reveal">
              We move mission-critical sites onto cloud you own—quietly, carefully, and with support after the flip.
              Nonprofits, healthcare, and social good are home turf.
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
