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
    title: 'Same depth, fairer math',
    copy: 'Nonprofits should not get a thinner process. You get the same careful thinking we bring to every project. The price is what flexes—not the care.',
  },
]

const how = [
  {
    title: 'Sliding scale',
    copy: 'We look at your budget, your stage, and what the work needs to do. Then we price so the project can actually ship—without pretending every organisation has the same runway.',
  },
  {
    title: 'Pro bono, for special cases',
    copy: 'Sometimes the right answer is to do the work for free. We keep that rare on purpose: when the mission is clear, the need is real, and we can give it the same attention as paid work.',
  },
  {
    title: 'Honest fit first',
    copy: 'If we are not the right studio, we will say so. Better a clear no than a half-built site that drains a small team.',
  },
]

const fit = [
  {
    title: 'Mission-led organisations',
    copy: 'Charities, NGOs, community groups, and environmental efforts that need a site, product, or systems that people can actually use.',
  },
  {
    title: 'Work that has to travel',
    copy: 'Teams spanning time zones, languages, or low-bandwidth contexts—where clarity and care matter more than polish for its own sake.',
  },
  {
    title: 'Partners who stay',
    copy: 'We prefer relationships over one-off handoffs. Launch is when the real work of keeping things healthy begins.',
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
              base="/photos/learn-trail"
              alt=""
              width={1024}
              height={576}
              sizes="100vw"
              priority
            />
            <div className="nphero__veil" />
          </div>
          <div className="wrap nphero__copy">
            <h1 id="nphero-title">
              For nonprofits.
              <br />
              <em>Sliding scale. Real care.</em>
            </h1>
            <p className="nphero__lede">
              We believe organisations that look after people and places should not have to choose between a thoughtful
              digital partner and a budget they can survive. We work on a sliding scale—and, in special cases, pro bono.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href="/#contact">
                Tell us what you are building
              </a>
              <a className="btn btn--outline" href="#how">
                How pricing works
              </a>
            </div>
          </div>
        </section>

        <section className="np-why" id="why" aria-labelledby="np-why-title">
          <div className="wrap">
            <Band m={80} label="Sunlight zone" note="Why this matters to us, not as a programme." />
            <div className="np-split">
              <h2 id="np-why-title" className="reveal">
                We have seen what good work holds up.
              </h2>
              <p className="np-lede reveal">
                Travelling and working across Africa and Asia left us with a simple conviction: when a mission is doing
                hard, necessary work on the ground, the web should help—not drain the people running it. That includes
                environmental work. The ocean taught us to notice what needs protecting.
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
            base="/photos/learn-coast"
            alt="Open coastline under a wide sky—the kind of place that makes environmental care feel immediate."
            width={1024}
            height={576}
            sizes="100vw"
          />
        </figure>

        <section className="np-how" id="how" aria-labelledby="np-how-title">
          <div className="wrap">
            <Band m={600} label="Twilight" note="How we make room without cutting corners." />
            <div className="np-split">
              <h2 id="np-how-title" className="reveal">
                Sliding scale. Pro bono when it must be.
              </h2>
              <p className="np-lede reveal">
                There is no public rate card that pretends every nonprofit is the same. We talk, we listen, and we find a
                number—or none—that lets the work be done properly.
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
                difference is how we price the partnership.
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
                Mention that you are a nonprofit when you reach out. Share the mission, the constraint, and what good
                would look like in a year. We reply personally—usually within a couple of days.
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
            <a href="/nonprofits/">Nonprofits</a>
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
