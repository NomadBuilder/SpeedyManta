import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const estate = [
  { name: 'Virtual Hospice & Portail', note: 'Main EN + FR public sites' },
  { name: 'Living My Culture', note: 'Culture and care content' },
  { name: 'Caring Together', note: 'EN + Soignons Ensemble FR' },
  { name: 'Healing Quilt', note: 'Public quilt experience' },
  { name: 'Saluting Service', note: 'EN + FR veterans programme' },
  { name: 'About Grief / LeDeuil', note: 'Grief resources, both languages' },
  { name: 'Shaped by Service', note: 'Content programme site' },
  { name: 'Ask a Professional', note: 'Clinical Q&A platform' },
  { name: 'Content CMS', note: 'Editors for multiple properties' },
  { name: 'Staff tools', note: 'CMS, tags, and supporting apps' },
]

const did = [
  {
    title: 'Map the whole estate',
    copy: 'Inventoried every public property, CMS, database, and DNS dependency across two prior hosts—so nothing important was left behind or flipped by accident.',
  },
  {
    title: 'Lift, prove parity, then cut over',
    copy: 'Stood each property up on CVH Azure while traffic still hit the old hosts. Checked pages and behaviour matched. Only then moved DNS—site by site, same public URLs.',
  },
  {
    title: 'Stay for the messy middle',
    copy: 'Media gaps, editor quirks, shared logins, bilingual domains, and the day the old Virtual Hospice hung. Request board and mailbox after cutover—not a drop-and-run migrate.',
  },
]

const outcomes = [
  {
    title: 'One estate CVH controls',
    copy: 'The sites families and clinicians use—plus the editors and tools behind them—now run under CVH’s Azure, not split across vendor boxes.',
  },
  {
    title: 'Same bookmarks, same domains',
    copy: 'No rebrand of the URLs. The front doors stayed familiar while ownership moved underneath.',
  },
  {
    title: 'Ready when a host failed',
    copy: 'When Virtual Hospice hung on a previous host in October, the Azure copy was already healthy—so cutover was a switch, not an invention under pressure.',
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
            <p className="whero__thesis reveal">A whole web estate—moved without breaking the front door.</p>
            <p className="whero__lede reveal">
              Speedy Manta took a bilingual palliative and grief network off two prior hosts and onto Azure that CVH
              owns: more than a dozen public properties, the editors behind them, and the DNS that tied it all
              together—then stayed to keep it running.
            </p>
            <dl className="whero__meta reveal">
              <div>
                <dt>Scope</dt>
                <dd>10+ public properties</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>English + French</dd>
              </div>
              <div>
                <dt>Move</dt>
                <dd>Two hosts → CVH Azure</dd>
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
                Canadian Virtual Hospice is not one website. It is a network people rely on in hard moments—main
                hospice sites in English and French, culture and caregiving programmes, grief resources, quilts,
                Ask a Professional, and the content systems staff use every day.
              </p>
              <p>
                That network lived across two previous hosting arrangements. Ownership was fuzzy, DNS sat with
                middlemen, and every property had its own quirks. A serious outage on the old Virtual Hospice made
                the risk plain: the mission could not go dark while someone else held the keys—and a half-move
                would leave half the estate stranded.
              </p>
            </div>
          </div>
        </section>

        <section className="work-sec" id="estate" aria-labelledby="estate-title">
          <div className="wrap">
            <Band m={400} label="Twilight" note="What had to move." />
            <h2 id="estate-title" className="reveal">
              What had to stay in check
            </h2>
            <p className="work-intro reveal">
              Each property needed a home on CVH Azure, a clean cutover, and the same public address families
              already knew.
            </p>
            <ul className="westate">
              {estate.map((item, i) => (
                <li className="reveal" key={item.name} style={{ transitionDelay: `${i * 40}ms` }}>
                  <span className="westate__name">{item.name}</span>
                  <span className="westate__note">{item.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work-sec" id="shift" aria-labelledby="shift-title">
          <div className="wrap">
            <Band m={700} label="Midnight" note="The shift." />
            <h2 id="shift-title" className="reveal">
              From split hosts to one estate
            </h2>
            <figure className="wshift reveal" aria-label="Before two prior hosts, after CVH Azure">
              <div className="wshift__side">
                <p className="wshift__label">Before</p>
                <p className="wshift__big">Two prior hosts</p>
                <p className="wshift__sub">Split estate · vendor boxes · fragile ownership across many sites</p>
              </div>
              <div className="wshift__arrow" aria-hidden="true" />
              <div className="wshift__side wshift__side--after">
                <p className="wshift__label">After</p>
                <p className="wshift__big">CVH Azure</p>
                <p className="wshift__sub">One estate · same public URLs · CVH holds every property</p>
              </div>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1400} label="Abyss" note="How we worked." />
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
              was the hosting move—so the organisation could keep serving people across the whole estate while those
              rebuilds continue.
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
              We partner with nonprofits, healthcare, and social good. If your sites are stuck across vendor
              hosts—or you need a careful move of a whole estate to cloud you control—tell us what you are carrying.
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
