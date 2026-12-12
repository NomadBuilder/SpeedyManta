import './App.css'
import './nonprofits.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { Photo } from './Photo'
import { SiteNav } from './SiteNav'

const EMAIL = 'requests@speedymanta.com'

const why = [
  {
    title: 'Places we have stood in',
    copy: 'Years working while travelling through Africa and Asia taught us that good tools are not a luxury. They are how people organise care, raise funds, and be found by the communities they serve.',
  },
  {
    title: 'The environment is not a side note',
    copy: 'We spend time in the water and on the road. We have seen what is fragile. Digital work should not ignore the places and climates it depends on—or the organisations trying to protect them.',
  },
  {
    title: 'Quality aimed at good',
    copy: 'We could chase any brief. We choose nonprofits, healthcare, and social good because depth and care matter most when the outcome is someone else’s wellbeing.',
  },
]

const how = [
  {
    title: 'Mission fit first',
    copy: 'If the work is not nonprofit, healthcare, or clear social good, we are probably not the right studio. We would rather say so early than stretch a partnership that does not fit.',
  },
  {
    title: 'Sliding scale for nonprofits',
    copy: 'For nonprofits we look at budget, stage, and what the work needs to do—then price so the project can actually ship, without pretending every organisation has the same runway.',
  },
  {
    title: 'Pro bono, for special cases',
    copy: 'Sometimes the right answer is to do the work for free. We keep that rare on purpose: when the mission is clear, the need is real, and we can give it the same attention as paid work.',
  },
]

const fit = [
  {
    title: 'Nonprofits and NGOs',
    copy: 'Charities, community groups, and field organisations that need a site, product, or systems people can actually use.',
  },
  {
    title: 'Healthcare',
    copy: 'Clinics, research groups, and health teams where clarity, trust, and careful systems are not optional.',
  },
  {
    title: 'Social and environmental good',
    copy: 'Organisations protecting people, places, and climates—work that has to hold up under real constraints, not slide-deck ones.',
  },
]

function Nonprofits() {
  useReveal()
  useDescent('a', 160)

  return (
    <div className="site site--np">
      <OceanLayers />

      <SiteNav page="nonprofits" />

      <main id="main">
        <section className="nphero" id="top" aria-labelledby="nphero-title">
          <div className="nphero__media" aria-hidden="true">
            <Photo
              base="/photos/dive-manta"
              alt=""
              width={1598}
              height={900}
              sizes="100vw"
              priority
            />
            <div className="nphero__veil" />
          </div>
          <div className="wrap nphero__copy">
            <h1 id="nphero-title">
              Mission-led work.
              <br />
              <em>That is who we build for.</em>
            </h1>
            <p className="nphero__lede">
              Speedy Manta partners with nonprofits, healthcare teams, and organisations doing social good. Same careful
              process. For nonprofits, sliding-scale pricing—and, in special cases, pro bono.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href="/#contact">
                Tell us what you are building
              </a>
              <a className="btn btn--outline" href="#how">
                How we work with you
              </a>
            </div>
          </div>
        </section>

        <section className="np-why" id="why" aria-labelledby="np-why-title">
          <div className="wrap">
            <Band m={80} label="Sunlight zone" note="Why this is the studio, not a side project." />
            <div className="np-split">
              <h2 id="np-why-title" className="reveal">
                We have seen what good work holds up.
              </h2>
              <p className="np-lede reveal">
                Travelling and working across Africa and Asia left us with a simple conviction: when a mission is doing
                hard, necessary work on the ground, the web should help—not drain the people running it. That includes
                healthcare and environmental work. The ocean taught us to notice what needs protecting.
              </p>
            </div>
            <ul className="np-grid">
              {why.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <figure className="np-shot">
          <Photo
            base="/photos/dive-deep"
            alt="A diver in quiet open water—the kind of place that makes care for the environment feel immediate."
            width={1600}
            height={900}
            sizes="100vw"
          />
        </figure>

        <section className="np-how" id="how" aria-labelledby="np-how-title">
          <div className="wrap">
            <Band m={600} label="Twilight" note="Fit first. Then fair terms." />
            <div className="np-split">
              <h2 id="np-how-title" className="reveal">
                Who we take on—and how we price.
              </h2>
              <p className="np-lede reveal">
                Our differentiator is simple: we care about social good and we will not trade quality away to prove it.
                Healthcare and mission-led commercial work sit alongside nonprofits; sliding scale and pro bono are how
                we make room when the budget is the constraint.
              </p>
            </div>
            <ol className="np-steps">
              {how.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="np-steps__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="np-fit" id="fit" aria-labelledby="np-fit-title">
          <div className="wrap">
            <Band m={1400} label="Midnight zone" note="Who this page is for." />
            <div className="np-split">
              <h2 id="np-fit-title" className="reveal">
                Built for missions with weight.
              </h2>
              <p className="np-lede reveal">
                Websites, UX, analytics, infrastructure, cybersecurity—the same services, held to the same standard. The
                filter is who the work is for.
              </p>
            </div>
            <ul className="np-grid">
              {fit.map((item, i) => (
                <li className="reveal" key={item.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="np-end" id="start" aria-labelledby="np-end-title">
          <div className="wrap">
            <Band m={3200} label="The abyss begins" note="If this sounds like you, write." />
            <div className="np-end__panel reveal">
              <h2 id="np-end-title">Tell us what you are trying to make happen.</h2>
              <p>
                Share the mission, the constraint, and what good would look like in a year. If you are a nonprofit,
                mention that—we will talk sliding scale. We reply personally, usually within a couple of days.
              </p>
              <div className="hero__actions">
                <a className="btn btn--glow" href="/#contact">
                  Start a project
                </a>
                <a className="btn btn--outline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <div className="foot__brand">
            <p className="foot__name">Speedy Manta</p>
            <p className="foot__give">5% of profits to causes that keep people and places whole.</p>
          </div>
          <div className="foot__meta">
            <a href="/#services">Services</a>
            <a href="/process/">Process</a>
            <a href="/learn/">Why us</a>
            <a href="/nonprofits/">Mission-led</a>
            <a href="/#faq">FAQ</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Nonprofits
