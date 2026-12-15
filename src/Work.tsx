import './App.css'
import './work.css'
import { OceanLayers, useDescent, useReveal } from './ocean'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const constraints = ['Bilingual network', 'Same public URLs', 'Multi-vendor estate', 'Always-on mission']

const mosaic = [
  {
    title: 'Public sites',
    copy: 'English and French front doors families and clinicians already use every day.',
  },
  {
    title: 'Programmes',
    copy: 'Grief, culture, and care properties woven into the same network—not side projects on the side.',
  },
  {
    title: 'Clinical tools',
    copy: 'Platforms staff rely on when people need answers in hard moments.',
  },
  {
    title: 'Editors & ops',
    copy: 'Content systems and the operational layer underneath the public face.',
  },
]

const approach = [
  {
    title: 'See the whole network',
    copy: 'Every property, dependency, and domain treated as one move—so nothing important is left stranded on a prior host.',
  },
  {
    title: 'Change the stack, not the address',
    copy: 'Stand the estate up on cloud CVH controls, prove it matches, then cut over. Bookmarks and bilingual URLs stay put.',
  },
  {
    title: 'Stay after the flip',
    copy: 'Infrastructure and ongoing support from one studio—so the network is not handed to the next vendor the week after go-live.',
  },
]

const outcomes = [
  {
    title: 'Their cloud',
    copy: 'The palliative and grief web network runs on Azure under CVH control—ready for the long haul, not another rented box.',
  },
  {
    title: 'Same front door',
    copy: 'Visitors keep the domains they already trust. The infrastructure changed; the public face did not.',
  },
  {
    title: 'One studio',
    copy: 'Hosting, web, and ops together—built for a mission that cannot afford a fractured vendor trail.',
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
            <p className="whero__push reveal">
              Dozen-plus properties. One owned network. Same front door for every visitor.
            </p>
            <p className="whero__lede reveal">
              Speedy Manta consolidated a bilingual healthcare web estate off scattered vendor hosts and onto cloud
              Canadian Virtual Hospice controls—clear ownership, familiar URLs, and a studio that stays accountable.
            </p>
            <dl className="whero__stats reveal">
              <div>
                <dt>Scope</dt>
                <dd>Dozen-plus properties</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>English + French</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>Owned cloud estate</dd>
              </div>
            </dl>
            <div className="hero__actions whero__actions reveal">
              <a className="btn btn--glow" href="/#contact">
                Start a project
              </a>
              <a className="btn btn--outline" href="#shift">
                See the shift
              </a>
            </div>
            <figure className="wshot wshot--hero reveal">
              <div className="wshot__frame">
                <img
                  src="/work/virtualhospice-home.jpg"
                  alt="Canadian Virtual Hospice homepage—the familiar public front door."
                  width={1200}
                  height={520}
                  decoding="async"
                />
              </div>
              <figcaption>The public front door stayed familiar while ownership moved underneath.</figcaption>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="challenge" aria-labelledby="challenge-title">
          <div className="wrap">
            <h2 id="challenge-title" className="reveal">
              What was stuck
            </h2>
            <div className="work-prose reveal">
              <p>
                Canadian Virtual Hospice is a bilingual network people lean on in hard moments—patients, families,
                and clinicians who need the sites to stay up and under trusted stewardship.
              </p>
              <p>
                That network lived across different vendors and environments. Ownership was hard to see. DNS sat
                outside their control. Nobody had a clean picture of what lived where, or who could change it.
              </p>
              <p>
                They needed the whole estate on cloud they own—without asking the public to learn new addresses, and
                without leaving half the network stranded on a host they did not control.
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
              A dozen-plus properties across the estate—not a single marketing site with a tidy CMS.
            </p>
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
            <p className="work-intro reveal">
              Not a single-site flip—consolidating a whole bilingual healthcare network into one estate CVH owns.
            </p>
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
                <p className="wshift__sub">CVH Azure · same public URLs · clear control · one studio accountable</p>
              </div>
            </figure>
          </div>
        </section>

        <section className="work-sec" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <h2 id="approach-title" className="reveal">
              How we worked
            </h2>
            <p className="work-intro reveal">
              Quiet consolidation—so the mission keeps serving people while the stack changes underneath.
            </p>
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
            <p className="work-intro reveal">
              Ownership they can defend. Continuity visitors never had to notice. A partner still on the line.
            </p>
            <ul className="wresults">
              {outcomes.map((o, i) => (
                <li className="reveal" key={o.title} style={{ transitionDelay: `${i * 55}ms` }}>
                  <h3>{o.title}</h3>
                  <p>{o.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work-sec" id="fit" aria-labelledby="fit-title">
          <div className="wrap work-fit">
            <h2 id="fit-title" className="reveal">
              Built for missions like this
            </h2>
            <div className="work-prose reveal">
              <p>
                Speedy Manta partners with nonprofits, healthcare, and social good. When your sites are stuck across
                vendors you do not control, we consolidate the estate onto cloud you own—and stay for the ops that
                follow.
              </p>
              <p>
                Infrastructure, web, and ongoing support in one studio. No fractured handoffs. No stack you cannot
                see.
              </p>
            </div>
          </div>
        </section>

        <section className="work-cta" aria-labelledby="work-cta-title">
          <div className="wrap">
            <h2 id="work-cta-title" className="reveal">
              Need a stack you actually own?
            </h2>
            <p className="reveal">
              Tell us what you are carrying. We move mission-critical estates onto cloud you control—and we stay.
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
