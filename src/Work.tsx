import './App.css'
import './work.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const moved = [
  {
    title: 'From the first host',
    items: [
      'Healing Quilt and Saluting Service (EN + FR)',
      'Umbraco 8 content estate — About Grief, LeDeuil, Shaped by Service, 2SLGBTQ+, MAiD',
      'Ask a Professional, with shared login kept intact across the cutover',
    ],
  },
  {
    title: 'From the second host',
    items: [
      'Classic Virtual Hospice and Portail Palliatif',
      'Staff CMS (Visual WebGui) and related stage',
      'Living My Culture',
      'Caring Together / Soignons Ensemble',
    ],
  },
  {
    title: 'Already on CVH Azure',
    items: [
      'Living Out Loud (EN + FR)',
      'Care Hub',
      'Learning Hub (Moodle VM)',
      'Supporting tools such as Tag Editor',
    ],
  },
]

const phases = [
  {
    title: 'Lift and prove',
    copy: 'Handoff packages, database restores, parity checks, and App Service builds in Canada East—before public DNS moved—so cutover was a switch, not a rebuild under fire.',
  },
  {
    title: 'Cut over without renaming the internet',
    copy: 'Public hostnames stayed. Quilts and Umbraco content moved in August; Virtual Hospice and the remaining legacy-host sites followed once Azure copies were live and DNS was under CVH control.',
  },
  {
    title: 'Own the stack',
    copy: 'Source in private GitHub, requests on a shared board, Azure SQL and App Service under CVH’s subscription—not locked inside a vendor’s black box.',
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
            <p className="whero__kicker reveal">Case study</p>
            <h1 id="whero-title" className="reveal">
              Canadian Virtual Hospice
            </h1>
            <p className="whero__lede reveal">
              A multi-site palliative and grief ecosystem moved off two prior hosts onto CVH’s own Azure—same public
              addresses, clearer ownership, and a stack Speedy Manta still helps run.
            </p>
            <dl className="whero__meta reveal">
              <div>
                <dt>Client</dt>
                <dd>Canadian Virtual Hospice</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Infrastructure · web · ongoing ops</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>Azure Canada East</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap">
            <Band m={80} label="Sunlight" note="What we walked into." />
            <div className="work-split">
              <h2 id="challenge-title" className="reveal">
                Two hosts. Many properties. One mission that could not go dark.
              </h2>
              <div className="work-prose reveal">
                <p>
                  CVH runs a bilingual web of sites for patients, families, clinicians, and partners—Virtual Hospice,
                  Living My Culture, Caring Together, quilts for Veterans and healing stories, Ask a Professional, and
                  more. The work lived across two previous hosting arrangements, with handoffs, DNS middlemen, and
                  production quirks that made ownership fuzzy.
                </p>
                <p>
                  The brief was clear: get everything onto CVH Azure, keep the public URLs, and separate the{' '}
                  <em>hosting move</em> from later product rebuilds (Umbraco 17, Moodle upgrades). Speedy Manta ran that
                  migration and still handles day-to-day web requests.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={600} label="Twilight" note="How the move was staged." />
            <h2 id="approach-title" className="reveal">
              Depth first. Then the switch.
            </h2>
            <ol className="work-phases">
              {phases.map((p, i) => (
                <li className="reveal" key={p.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="work-phases__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="work-sec" id="scope" aria-labelledby="scope-title">
          <div className="wrap">
            <Band m={1500} label="Midnight" note="What landed where." />
            <h2 id="scope-title" className="reveal">
              What moved onto CVH Azure
            </h2>
            <p className="work-lede reveal">
              Public DNS for the migration targets now points at CVH App Services. Sites that were already on Azure
              stayed; YouthGrief (WordPress) was left alone on purpose.
            </p>
            <div className="work-cols">
              {moved.map((col, i) => (
                <div className="reveal" key={col.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <h3>{col.title}</h3>
                  <ul>
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="work-sec work-sec--accent" id="moment" aria-labelledby="moment-title">
          <div className="wrap">
            <Band m={2800} label="Still descending" note="When readiness mattered." />
            <div className="work-split">
              <h2 id="moment-title" className="reveal">
                The old Virtual Hospice hung. Azure was already warm.
              </h2>
              <div className="work-prose reveal">
                <p>
                  In October 2026, the previous host’s Virtual Hospice and Portail Palliatif stopped returning HTTP while
                  other sites on the same IP kept answering. The Azure copy Speedy Manta had prepared was healthy. DNS
                  had not yet pointed at it—so the outage became the cutover: move public Virtual Hospice and Portail to
                  Azure carefully, without dragging CMS and stage onto the wrong app, and leave mail and Learning Hub
                  alone.
                </p>
                <p>
                  That is the point of lifting before you flip: when the legacy box fails, you are not inventing a plan
                  under pressure.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="work-sec" id="result" aria-labelledby="result-title">
          <div className="wrap">
            <Band m={4000} label="The abyss begins" note="Where things stand." />
            <h2 id="result-title" className="reveal">
              Owned infrastructure. Same front door.
            </h2>
            <ul className="work-results">
              <li className="reveal">
                <h3>CVH Azure is the public home</h3>
                <p>
                  Virtual Hospice, Portail, Living My Culture, Caring Together, quilts, Umbraco content, Ask a
                  Professional, and the sites that were already there now resolve on CVH’s subscription in Canada East.
                </p>
              </li>
              <li className="reveal" style={{ transitionDelay: '70ms' }}>
                <h3>Migration ≠ rebuild</h3>
                <p>
                  Umbraco 17 replacements, Moodle upgrades, and a new Virtual Hospice are separate streams. The hosting
                  move finished first so the organisation could keep serving families while those rebuilds continue.
                </p>
              </li>
              <li className="reveal" style={{ transitionDelay: '140ms' }}>
                <h3>Ops that stick</h3>
                <p>
                  A shared request board, Speedy Manta on requests@, GitHub for source, and the messy realities of legacy
                  stacks (channel-file publish, IE-mode CMS) documented and supported—not abandoned after cutover.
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
              We partner with nonprofits, healthcare, and social good. If your sites are trapped on a vendor host—or you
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
