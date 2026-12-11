import { useMemo, useState } from 'react'
import './App.css'
import './learn.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { LearnGlobe } from './LearnGlobe'
import { countries, regionCounts, regions, type Country, type Region } from './learnCountries'

const EMAIL = 'requests@speedymanta.com'

const CALL_HREF =
  `mailto:${EMAIL}?subject=${encodeURIComponent('20-minute intro call')}` +
  `&body=${encodeURIComponent(
    "Hi Speedy Manta,\n\nI'd like to book a 20-minute intro call.\n\nWhat I'm trying to make happen:\n\nWhere I'm based / best times:\n\nThanks,\n",
  )}`

const reading = [
  {
    title: 'Longer attention',
    copy: 'A book asks for hours, not seconds. That habit is the same one a hard product problem needs.',
  },
  {
    title: 'Better questions',
    copy: 'The more we read, the faster we spot what is really being asked underneath a brief.',
  },
  {
    title: 'Borrowed experience',
    copy: 'Other people spent years learning things. We get to start from there, instead of from a prompt.',
  },
]

const meet = [
  {
    title: 'People, not personas',
    copy: 'On the road we meet founders, shopkeepers, nonprofits, travellers and teams in their own context. That is research you cannot fake with a dashboard.',
  },
  {
    title: 'Markets with texture',
    copy: 'A product that feels obvious in Toronto can feel wrong in Nairobi or Lisbon. We have watched how people actually buy, trust and hesitate in different places.',
  },
  {
    title: 'Quiet judgment',
    copy: 'Inspiration is not a mood board. It is the habit of noticing what works for real humans, then bringing that care into the work.',
  },
  {
    title: 'Stories we did not invent',
    copy: 'The best insights arrive in conversations we did not schedule. We stay open enough to catch them.',
  },
]

const events = [
  {
    title: 'Marketing and tech rooms worldwide',
    copy: 'We show up at industry events across countries—not as tourists with lanyards, but to hear what teams are wrestling with right now.',
  },
  {
    title: 'Panels and stages',
    copy: 'We present, sit on panels and join the conversation in public. Teaching forces clarity. Clarity is what clients feel in the work.',
  },
  {
    title: 'Up to date, on purpose',
    copy: 'Trends move fast. We stay current by being in the rooms where the craft is argued over, not only by reading summaries of them.',
  },
  {
    title: 'A network with a pulse',
    copy: 'The people we meet keep sending signal back: what broke, what shipped, what users hated. That feedback loop keeps us sharp.',
  },
]

function Learn() {
  useReveal()
  useDescent('a', 160)
  const [region, setRegion] = useState<Region | 'All'>('All')
  const [active, setActive] = useState<string | null>(null)

  const grouped = useMemo(() => {
    const map = Object.fromEntries(regions.map((r) => [r, [] as Country[]])) as Record<
      Region,
      Country[]
    >
    for (const c of countries) map[c.region].push(c)
    return map
  }, [])

  const shownRegions = region === 'All' ? regions : [region]

  return (
    <div className="site site--learn">
      <OceanLayers />

      <header className="nav">
        <a className="nav__brand" href="/" aria-label="Speedy Manta, home">
          <img src="/logo-mark-light.png" alt="" width={36} height={39} />
          <span className="nav__name">Speedy Manta</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          <a href="/#services">Services</a>
          <a href="/process/">Process</a>
          <a href="/learn/" aria-current="page">
            Learn
          </a>
          <a className="nav__cta" href={CALL_HREF}>
            Book<span className="nav__cta-more"> a call</span>
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="lhero" id="top" aria-labelledby="lhero-title">
          <div className="wrap">
            <p className="kicker">How we learn</p>
            <h1 id="lhero-title">
              Lived experience.
              <br />
              <em>Not generated polish.</em>
            </h1>
            <p className="lhero__lede">
              Plenty of agencies can spin up a site with AI. We bring something harder to copy: years on the road,
              stacks of books, rooms full of marketers and builders, and conversations with people we did not meet on a
              Zoom tile. That is where our judgment comes from.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href="#world">
                See where we have been
              </a>
              <a className="btn btn--outline" href={CALL_HREF}>
                Book a 20-minute intro call
              </a>
            </div>
          </div>
        </section>

        <section className="diff" aria-labelledby="diff-title">
          <div className="wrap">
            <h2 id="diff-title" className="visually-hidden">
              What we offer beyond AI-first agencies
            </h2>
            <div className="diff__grid">
              <article className="diff__card diff__card--live reveal">
                <h3>What we bring</h3>
                <p>
                  Real places, real audiences, real events. Reading that compounds. Panels that force us to defend our
                  thinking out loud. Inspiration from people we meet in the wild.
                </p>
              </article>
              <article className="diff__card reveal">
                <h3>What AI cannot replace</h3>
                <p>
                  Taste earned slowly. Empathy from standing in someone else&apos;s market. The confidence to say no to a
                  clever idea that will not work for the humans who have to live with it.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="learn-sec" id="reading" aria-labelledby="reading-title">
          <div className="wrap">
            <Band m={80} label="Sunlight zone" note="Long inputs. Slow thinking." />
            <div className="head reveal">
              <p className="kicker">We read</p>
              <h2 id="reading-title">About fifty books a year. On purpose.</h2>
              <p>
                Not as a flex—as training. Deep reading keeps our attention long enough for hard problems, and keeps our
                language sharp enough to explain them.
              </p>
            </div>
            <ul className="read__stats">
              <li className="reveal">
                <strong>~50</strong>
                <span>books a year between us</span>
              </li>
              <li className="reveal" style={{ transitionDelay: '80ms' }}>
                <strong>Hours</strong>
                <span>of uninterrupted attention, practised weekly</span>
              </li>
              <li className="reveal" style={{ transitionDelay: '160ms' }}>
                <strong>Depth</strong>
                <span>before speed—the same order we bring to projects</span>
              </li>
            </ul>
            <ul className="read__points">
              {reading.map((r, i) => (
                <li className="reveal" key={r.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <h3>{r.title}</h3>
                  <p>{r.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="learn-sec" id="world" aria-labelledby="world-title">
          <div className="wrap">
            <Band m={600} label="Twilight zone" note="The map is part of the practice." />
            <div className="head reveal">
              <p className="kicker">We travel</p>
              <h2 id="world-title">Fifty-nine countries. One continuous education.</h2>
              <p>
                The globe below is not a trophy case. It is a record of places that changed how we listen, design and
                build—because the people there taught us something a slide deck never would.
              </p>
            </div>

            <div className="world__layout">
              <figure className="globe-wrap reveal">
                <LearnGlobe
                  active={active}
                  region={region}
                  onHover={setActive}
                  onSelect={(c) => setActive(c.name)}
                />
                <figcaption className="globe-caption">
                  {active ? active : 'Hover a point—or pick a country from the list.'}
                </figcaption>
              </figure>

              <div className="world__aside reveal">
                <div className="world__filters" role="group" aria-label="Filter by region">
                  <button
                    type="button"
                    className={region === 'All' ? 'is-on' : ''}
                    onClick={() => setRegion('All')}
                  >
                    All · {countries.length}
                  </button>
                  {regions.map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={region === r ? 'is-on' : ''}
                      onClick={() => setRegion(r)}
                    >
                      {r} · {regionCounts[r]}
                    </button>
                  ))}
                </div>
                <p className="world__active" aria-live="polite">
                  {active ? (
                    <>
                      {active}{' '}
                      <span>
                        · {countries.find((c) => c.name === active)?.region}
                      </span>
                    </>
                  ) : (
                    <span>59 countries across five regions</span>
                  )}
                </p>
                {shownRegions.map((r) => (
                  <div className="region-block" key={r}>
                    <h3>
                      {r} ({regionCounts[r]})
                    </h3>
                    <ul>
                      {grouped[r].map((c) => (
                        <li key={c.name}>
                          <button
                            type="button"
                            className={active === c.name ? 'is-active' : ''}
                            onMouseEnter={() => setActive(c.name)}
                            onFocus={() => setActive(c.name)}
                            onClick={() => setActive(c.name)}
                          >
                            {c.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="learn-sec" id="people" aria-labelledby="people-title">
          <div className="wrap">
            <Band m={1500} label="Midnight zone" note="Inspiration has a human face." />
            <div className="head reveal">
              <p className="kicker">We meet people</p>
              <h2 id="people-title">Inspiration comes from the humans in front of us.</h2>
              <p>
                AI can remix patterns. It cannot sit with someone in a market stall, a boardroom or a hostel kitchen and
                notice what they are afraid to say about their product.
              </p>
            </div>
            <ul className="meet__grid">
              {meet.map((m, i) => (
                <li className="reveal" key={m.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <h3>{m.title}</h3>
                  <p>{m.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="learn-sec" id="events" aria-labelledby="events-title">
          <div className="wrap">
            <Band m={2800} label="Still descending" note="The industry, in person." />
            <div className="head reveal">
              <p className="kicker">We show up</p>
              <h2 id="events-title">Events, panels, and the craft in public.</h2>
              <p>
                Staying current is not a newsletter habit alone. We go to marketing and tech events in many countries,
                and we speak when we have something useful to say.
              </p>
            </div>
            <ul className="events__grid">
              {events.map((e, i) => (
                <li className="reveal" key={e.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <h3>{e.title}</h3>
                  <p>{e.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="beyond" id="beyond" aria-labelledby="beyond-title">
          <div className="wrap">
            <Band m={4200} label="The abyss begins" note="What this means for your project." />
            <div className="beyond__panel reveal">
              <p className="kicker">Beyond the AI default</p>
              <h2 id="beyond-title">You get partners who have been somewhere.</h2>
              <p>
                Tools matter. We use them. What you cannot buy from a model is the judgment that comes from reading
                deeply, travelling widely, presenting in rooms that push back, and learning from people we meet along the
                way. That is the difference we bring into every Speedy Manta project.
              </p>
              <div className="hero__actions">
                <a className="btn btn--glow" href={CALL_HREF}>
                  Book a 20-minute intro call
                </a>
                <a className="btn btn--outline" href="/process/">
                  See how we work
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <p className="foot__name">Speedy Manta</p>
          <div className="foot__meta">
            <a href="/#services">Services</a>
            <a href="/process/">Process</a>
            <a href="/learn/">How we learn</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Learn
