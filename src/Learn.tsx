import './App.css'
import './learn.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { LearnGlobe } from './LearnGlobe'
import { Photo } from './Photo'
import { SiteNav } from './SiteNav'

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

  return (
    <div className="site site--learn">
      <OceanLayers />

      <SiteNav page="learn" />

      <main id="main">
        <section className="lhero" id="top" aria-labelledby="lhero-title">
          <div className="lhero__media" aria-hidden="true">
            <Photo
              base="/photos/learn-coast"
              alt=""
              width={1024}
              height={576}
              sizes="100vw"
              priority
            />
            <div className="lhero__veil" />
          </div>
          <div className="wrap lhero__copy">
            <h1 id="lhero-title">
              Lived experience.
              <br />
              <em>Not empty AI generation.</em>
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
              <h2 id="reading-title">About a hundred books a year. On purpose.</h2>
              <p>
                Not as a flex—as training. Deep reading keeps our attention long enough for hard problems, and keeps our
                language sharp enough to explain them.
              </p>
            </div>
            <ul className="read__stats">
              <li className="reveal">
                <strong>~100</strong>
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
            <p className="read__shelves reveal">
              See what we are reading:{' '}
              <a
                className="link"
                href="https://www.goodreads.com/user/show/14018739-aazir"
                target="_blank"
                rel="noreferrer"
              >
                Aazir on Goodreads ↗
              </a>
              <span aria-hidden="true"> · </span>
              <a
                className="link"
                href="https://www.goodreads.com/user/show/64133797-kie"
                target="_blank"
                rel="noreferrer"
              >
                Kiera on Goodreads ↗
              </a>
            </p>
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

        <figure className="learn-shot reveal">
          <Photo
            base="/photos/learn-trail"
            alt="One of us walking a mountain boardwalk through open valley and snowy peaks."
            width={1024}
            height={576}
            sizes="100vw"
          />
          <figcaption>Out on the road—the same attention we bring back to the work.</figcaption>
        </figure>

        <section className="learn-sec" id="world" aria-labelledby="world-title">
          <div className="wrap">
            <Band m={600} label="Twilight zone" note="The map is part of the practice." />
            <div className="head reveal">
              <h2 id="world-title">The road is part of the curriculum.</h2>
              <p>
                Years of living and working across continents changed how we listen. Each place left a mark on how we
                design and build—not as a checklist of stamps, but as quiet context we bring into the work.
              </p>
            </div>

            <div className="world__layout reveal">
              <figure className="globe-wrap">
                <LearnGlobe />
              </figure>
              <aside className="world__aside">
                <p className="world__aside-copy">
                  Countless places that reshaped how we pay attention.
                </p>
                <p className="world__count">
                  <strong>~60</strong>
                  <span>Countries</span>
                </p>
              </aside>
            </div>
          </div>
        </section>

        <figure className="learn-shot reveal">
          <Photo
            base="/photos/learn-penguins"
            alt="African penguins on a bright beach with turquoise water and granite rocks."
            width={1024}
            height={576}
            sizes="100vw"
          />
          <figcaption>The kind of place that resets what you think is normal.</figcaption>
        </figure>

        <section className="learn-sec" id="people" aria-labelledby="people-title">
          <div className="wrap">
            <Band m={1500} label="Midnight zone" note="Inspiration has a human face." />
            <div className="head reveal">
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

        <figure className="learn-shot reveal">
          <Photo
            base="/photos/learn-cliff"
            alt="One of us sitting on a rock ledge high above a blue coastal bay and green mountainside."
            width={1600}
            height={900}
            sizes="100vw"
          />
          <figcaption>Quiet enough to notice what matters.</figcaption>
        </figure>

        <section className="learn-sec" id="events" aria-labelledby="events-title">
          <div className="wrap">
            <Band m={2800} label="Still descending" note="The industry, in person." />
            <div className="head reveal">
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

        <figure className="learn-shot reveal">
          <Photo
            base="/photos/learn-safari"
            alt="Riding on horseback past giraffes under tall trees on a bright African plain."
            width={1024}
            height={576}
            sizes="100vw"
          />
          <figcaption>Far from the laptop—still paying attention.</figcaption>
        </figure>

        <section className="beyond" id="beyond" aria-labelledby="beyond-title">
          <div className="wrap">
            <Band m={4200} label="The abyss begins" note="What this means for your project." />
            <div className="beyond__panel reveal">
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
            <a href="/learn/">Learn</a>
            <a href="/#faq">FAQ</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Learn
