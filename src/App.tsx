import './App.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { Engagements, EnquiryForm, Faq, InTheWater, People, ServiceIncludes, Shelf } from './BSections'

const EMAIL = 'requests@speedymanta.com'

const CALL_HREF =
  `mailto:${EMAIL}?subject=${encodeURIComponent('20-minute intro call')}` +
  `&body=${encodeURIComponent(
    "Hi Speedy Manta,\n\nI'd like to book a 20-minute intro call.\n\nWhat I'm trying to make happen:\n\nWhere I'm based / best times:\n\nThanks,\n",
  )}`

const services = [
  {
    title: 'Web Development',
    copy: 'Websites, web apps and content platforms that load fast, read clearly, and are easy for your team to run long after launch.',
  },
  {
    title: 'UX Design',
    copy: 'Research, flows and interfaces shaped around the people using them, so the thing you ship is clear on the first try.',
  },
  {
    title: 'Analytics',
    copy: 'Measurement you can trust. We set up the tracking, dashboards and reporting that show what is working and what to fix next.',
  },
  {
    title: 'IT Infrastructure',
    copy: 'Hosting, cloud, security and the systems underneath it all, set up to stay quick, stable and easy to look after.',
  },
]

const steps = [
  { title: 'Dive in', copy: 'We start with the problem and the people living with it, long before we talk about features.' },
  { title: 'Chart it', copy: 'A clear map and a small scope. Decisions made early, in plain language.' },
  { title: 'Build', copy: 'Working software in front of you quickly, then sharpened in short, honest loops.' },
  { title: 'Stay close', copy: 'Launch is the start of the relationship. We keep the work healthy.' },
]

const beliefs = [
  { title: 'Think deeply', copy: 'The first answer is rarely the right one. We stay with a problem until we understand it.' },
  { title: 'Care properly', copy: 'Behind every screen is a person. We build for them, and for the team who has to run it.' },
  { title: 'Move with intent', copy: 'Speed is what depth buys you. We decide carefully so we can build quickly.' },
]

const ticker = ['Web Development', 'UX Design', 'Analytics', 'IT Infrastructure']

function Dive({
  src,
  alt,
  w,
  h,
  variant,
  kicker,
  title,
  children,
}: {
  src: string
  alt: string
  w: number
  h: number
  variant: 'split' | 'wide' | 'deep'
  kicker: string
  title: string
  children: React.ReactNode
}) {
  const text = (
    <div className="dive__text reveal">
      <p className="kicker">{kicker}</p>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
  const frame = (
    <figure className="dive__frame reveal">
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </figure>
  )
  return (
    <aside className={`dive dive--${variant}`}>
      <div className="wrap dive__inner">
        <>
          {frame}
          {text}
        </>
      </div>
    </aside>
  )
}

function App({ variant = 'a' }: { variant?: 'a' | 'b' }) {
  const B = variant === 'b'
  useReveal()
  useDescent(variant)

  return (
    <div className={B ? 'site site--b' : 'site'}>
      <OceanLayers />

      <header className="nav">
        <a className="nav__brand" href="#top" aria-label="Speedy Manta, back to top">
          <img src="/logo-mark-light.png" alt="" width={36} height={39} />
          <span className="nav__name">Speedy Manta</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          <a href="#services">Services</a>
          <a href="/process/">Process</a>
          {B && <a href="#shelf">Books</a>}
          <a className="nav__cta" href={`mailto:${EMAIL}`}>
            Start<span className="nav__cta-more"> a project</span>
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__sea" aria-hidden="true">
            <div className="hero__glow" />
            <div className="hero__rays" />
            <div className="caustics caustics--a" />
            <div className="caustics caustics--b" />
            <div className="hero__haze" />
            <div className="hero__vignette" />
          </div>

          <div className="hero__inner">
            <img
              className="hero__logo"
              src="/logo-wordmark-light.png"
              alt="Speedy Manta"
              width={353}
              height={433}
            />
            <h1 id="hero-title">
              <span className="line">
                <span>We think deep.</span>
              </span>
              <span className="line">
                <span>We build fast.</span>
              </span>
            </h1>
            <p className="hero__lede">
              We care about the people on the other side of the screen, and we
              work through every problem properly before we build, design and set
              up what solves it.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href={`mailto:${EMAIL}`}>
                Start a project
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn btn--outline" href="#services">
                See what we do
              </a>
            </div>
          </div>

          <a className="cue" href="#services">
            <span>Scroll to descend</span>
            <i />
          </a>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((n) => (
              <ul key={n}>
                {[...ticker, ...ticker, ...ticker].map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <Dive
          variant="split"
          src="/photos/dive-surface.jpg"
          w={896}
          h={1024}
          alt="One of us diving down through bright blue water, sunlight and bubbles streaming above."
          kicker="Not just a metaphor"
          title="We actually go down there."
        >
          The ocean is where we do our best thinking. Slow breath, no
          notifications, nothing to do but pay attention. We take that habit
          back up to the surface with us.
        </Dive>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <Band m={50} label="Sunlight zone" note="Plenty of light. Easy to move fast up here." />
            <div className="head reveal">
              <p className="kicker">What we do</p>
              <h2 id="services-title">Four things, done with care.</h2>
            </div>
            <ol className="rows">
              {services.map((s, i) => (
                <li className="row reveal" key={s.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="row__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                  {B && <ServiceIncludes index={i} />}
                </li>
              ))}
            </ol>
            {B && <Engagements />}
          </div>
        </section>

        <Dive
          variant="wide"
          src="/photos/dive-manta.jpg"
          w={1600}
          h={901}
          alt="One of us swimming over a reef while a large dark manta ray glides past."
          kicker="Why a manta"
          title="Fast, graceful, in no hurry to prove it."
        >
          That is the pace we want to work at. Quick where it counts, calm
          everywhere else.
        </Dive>

        <section className="approach" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1000} label="Midnight zone begins" note="No sunlight at all. Only what you bring down with you." />
            <div className="head reveal">
              <p className="kicker">How we work</p>
              <h2 id="approach-title">Depth first. Then speed.</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li className="step reveal" key={s.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </li>
              ))}
            </ol>
            <a className="link approach__more reveal" href="/process/">
              See the full process, from diligence to support &rarr;
            </a>
          </div>
        </section>

        {B && <InTheWater />}

        {B && (
          <Shelf
            band={
              <Band
                m={2000}
                label="Slow reading"
                note="Long inputs make for slow, good thinking."
              />
            }
          />
        )}

        <Dive
          variant="deep"
          src="/photos/dive-deep.jpg"
          w={1600}
          h={900}
          alt="One of us gliding through dark blue open water, lit from above."
          kicker="Down here"
          title="Quiet enough to think."
        >
          Out past the light there is very little noise. That is where the
          hard problems start to make sense.
        </Dive>

        <section className="studio" id="studio" aria-labelledby="studio-title">
          <div className="wrap">
            <Band m={2500} label="Still descending" note="Cold, quiet and unhurried. This is where the real thinking happens." />
            <div className="studio__grid">
              <div className="reveal">
                <p className="kicker">The studio</p>
                <h2 id="studio-title">People who care how deep it goes.</h2>
              </div>
              <div className="studio__text reveal">
                <p>
                  Kiera Dube and Aazir Munir run Speedy Manta together, and have
                  spent years working while travelling the world. It has taught
                  us to communicate clearly across time zones, to adapt quickly,
                  and to pay close attention to what is in front of us.
                </p>
                <p>
                  Kiera is a thoughtful UX designer and researcher who has
                  worked with Fortune 500 companies and start-ups alike.
                </p>
                <p>
                  Aazir comes from physics and philosophy, then a career
                  building digital products and AI-powered tools. He is drawn
                  to the hardest question in the room, and to finding a clear,
                  honest way to answer it.
                </p>
                <a className="link" href="https://aazirmunir.com" target="_blank" rel="noreferrer">
                  More from Aazir at aazirmunir.com ↗
                </a>
              </div>
            </div>

            {B && <People />}

            <ul className="beliefs">
              {beliefs.map((b, i) => (
                <li className="reveal" key={b.title} style={{ transitionDelay: `${i * 90}ms` }}>
                  <h3>{b.title}</h3>
                  <p>{b.copy}</p>
                </li>
              ))}
            </ul>

            <ul className="facts reveal">
              <li>
                <strong>55+</strong>
                <span>countries visited</span>
              </li>
              <li>
                <strong>5</strong>
                <span>years on the road</span>
              </li>
            </ul>
            {B && <Faq />}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <Band m={4000} label="The abyss begins" note="Crushing pressure, total dark. The few things that live here glow." />
            <p className="kicker reveal">Say hello</p>
            <h2 id="contact-title" className="reveal">
              Something worth going deep on?
            </h2>
            <a className="contact__mail reveal" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <p className="contact__note reveal">Tell us what you are trying to make happen. We reply personally.</p>
            <a className="btn btn--outline contact__call reveal" href={CALL_HREF}>
              Or book a 20-minute intro call
              <span aria-hidden="true">&rarr;</span>
            </a>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <p className="foot__name">Speedy Manta</p>
          <div className="foot__meta">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="https://speedymanta.com">speedymanta.com</a>
            <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
