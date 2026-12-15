import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const approach = [
  {
    title: 'One estate, not a pile of sites',
    copy: 'A dozen-plus bilingual properties—public sites, programmes, and editors—treated as one network to land on cloud CVH controls.',
  },
  {
    title: 'Same front doors',
    copy: 'English and French URLs stayed put. Families and clinicians kept the bookmarks they already trusted while ownership moved underneath.',
  },
  {
    title: 'Stay accountable',
    copy: 'Infrastructure and ongoing ops from one studio—so the estate does not get handed between vendors after go-live.',
  },
]

const outcomes = [
  {
    title: 'Cloud they own',
    copy: 'The palliative and grief web network now runs on Azure under CVH control—ready for the long term.',
  },
  {
    title: 'A familiar public face',
    copy: 'No forced rebrand of the front door. Same domains, clearer ownership behind them.',
  },
  {
    title: 'One studio for the stack',
    copy: 'Hosting, web, and support in one place—built for nonprofits and healthcare that need the network to stay up.',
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
              Speedy Manta moved a bilingual healthcare web estate—a dozen-plus properties across two prior
              hosts—onto cloud Canadian Virtual Hospice controls. Same public URLs. Full ownership. A partner who
              stays.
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
            <Band m={400} label="Twilight" note="" />
            <h2 id="challenge-title" className="reveal">
              The problem
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice is not one website. It is a bilingual network of a dozen-plus public
                properties, programme sites, and the editors behind them—serving patients, families, and clinicians
                who need the network to stay up.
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

        <section className="work-sec" id="shift" aria-labelledby="shift-title">
          <div className="wrap">
            <Band m={900} label="Midnight" note="" />
            <h2 id="shift-title" className="reveal">
              The shift
            </h2>
            <p className="work-intro reveal">
              Not a single-site flip—consolidating a whole bilingual healthcare network into one estate CVH owns.
            </p>
            <figure
              className="wshift reveal"
              aria-label="Before a scattered multi-property estate, after one owned network"
            >
              <div className="wshift__side">
                <p className="wshift__label">Before</p>
                <p className="wshift__big">Dozen-plus properties</p>
                <p className="wshift__sub">
                  Split across two prior hosts · mixed environments · ownership hard to see · DNS outside their
                  hands
                </p>
              </div>
              <div className="wshift__arrow" aria-hidden="true" />
              <div className="wshift__side wshift__side--after">
                <p className="wshift__label">After</p>
                <p className="wshift__big">One owned network</p>
                <p className="wshift__sub">
                  Whole estate on CVH Azure · same public URLs · clear control · one studio accountable
                </p>
              </div>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1600} label="Abyss" note="" />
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
            <Band m={2800} label="Still descending" note="" />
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
              <img
                src="/work/virtualhospice-home.jpg"
                alt="Canadian Virtual Hospice homepage."
                width={1200}
                height={520}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Want a stack you actually own?
            </h2>
            <p className="reveal">
              Infrastructure for nonprofits, healthcare, and social good—mission-critical sites on cloud you
              control, with a studio that stays.
            </p>
            <div className="hero__actions reveal">
              <a className="btn btn--glow" href="/#contact">
                Start a project
              </a>
              <a className="btn btn--outline" href="/#services">
                Our services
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
