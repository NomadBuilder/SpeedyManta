import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const did = [
  {
    title: 'Lift first',
    copy: 'Stood up the sites on CVH’s own Azure—tested and parity-checked—while public traffic still hit the old hosts.',
  },
  {
    title: 'Flip DNS, keep URLs',
    copy: 'Moved domains when ready. Families and clinicians kept the same bookmarks; ownership moved underneath.',
  },
  {
    title: 'Stay for ops',
    copy: 'Request board, mailbox, and the messy legacy details that only show up after cutover—not a drop-and-run migrate.',
  },
]

const outcomes = [
  {
    title: 'One Azure estate',
    copy: 'Virtual Hospice, Portail, Living My Culture, Caring Together, quilts, content CMS, and Ask a Professional now run under CVH control.',
  },
  {
    title: 'Same public addresses',
    copy: 'No rebrand of the URLs. The front door stayed familiar while the infrastructure changed.',
  },
  {
    title: 'Ready when the old host failed',
    copy: 'When Virtual Hospice hung on the previous host in October, the Azure copy was already healthy—so cutover was a switch, not an invention.',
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
            <p className="whero__thesis reveal">Owned infrastructure. Same front door.</p>
            <p className="whero__lede reveal">
              Speedy Manta moved a bilingual palliative and grief web estate off two prior hosts onto Azure that CVH
              owns—then stayed to keep it running.
            </p>
            <dl className="whero__meta reveal">
              <div>
                <dt>Industry</dt>
                <dd>Healthcare · nonprofit</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>Infrastructure · web · ops</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>Canada</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap work-narrow">
            <Band m={80} label="Sunlight" note="The situation." />
            <h2 id="challenge-title" className="reveal">
              The challenge
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice serves patients, families, and clinicians across a network of bilingual
                sites—Virtual Hospice, Living My Culture, Caring Together, quilts, Ask a Professional, and more.
              </p>
              <p>
                That estate lived across two previous hosting arrangements. Ownership was fuzzy, DNS sat with
                middlemen, and a serious outage on the old Virtual Hospice made the risk impossible to ignore: the
                mission could not go dark while someone else held the keys.
              </p>
            </div>
          </div>
        </section>

        <section className="work-sec" id="shift" aria-labelledby="shift-title">
          <div className="wrap">
            <Band m={500} label="Twilight" note="The shift." />
            <h2 id="shift-title" className="reveal">
              From vendor hosts to CVH Azure
            </h2>
            <figure className="wshift reveal" aria-label="Before two prior hosts, after CVH Azure">
              <div className="wshift__side">
                <p className="wshift__label">Before</p>
                <p className="wshift__big">Two prior hosts</p>
                <p className="wshift__sub">Split estate · vendor-controlled boxes · fragile ownership</p>
              </div>
              <div className="wshift__arrow" aria-hidden="true" />
              <div className="wshift__side wshift__side--after">
                <p className="wshift__label">After</p>
                <p className="wshift__big">CVH Azure</p>
                <p className="wshift__sub">One estate · same public URLs · CVH holds the stack</p>
              </div>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1200} label="Midnight" note="How we worked." />
            <h2 id="approach-title" className="reveal">
              What we did
            </h2>
            <ol className="wdid">
              {did.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="wdid__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="work-aside reveal">
              Product rebuilds (Umbraco upgrades, Moodle, a new Virtual Hospice) are separate streams. This engagement
              was the hosting move—so the organisation could keep serving people while those rebuilds continue.
            </p>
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
              Need a stack you actually own?
            </h2>
            <p className="reveal">
              We partner with nonprofits, healthcare, and social good. If your sites are stuck on a vendor host—or you
              need a careful move to cloud you control—tell us what you are carrying.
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
