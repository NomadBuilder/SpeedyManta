import { useEffect } from 'react'
import './App.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import { EnquiryForm, Faq, People } from './BSections'
import { Photo } from './Photo'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const EMAIL = 'requests@speedymanta.com'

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
  {
    title: 'Cybersecurity',
    copy: 'Hardening, reviews and practical defences so your sites and systems stay protected without slowing the work down.',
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
  { title: 'Choose the work', copy: 'We focus on nonprofits, healthcare, and social good. Quality and care land harder when the mission is real.' },
  { title: 'Move with intent', copy: 'Speed is what depth buys you. We decide carefully so we can build quickly.' },
]

const ticker = ['Web Development', 'UX Design', 'Analytics', 'IT Infrastructure', 'Cybersecurity']

function Dive({
  base,
  alt,
  w,
  h,
  variant,
  title,
  children,
  smWidth,
  smSuffix,
}: {
  base: string
  alt: string
  w: number
  h: number
  variant: 'split' | 'wide' | 'deep'
  title: string
  children: React.ReactNode
  smWidth?: number
  smSuffix?: string
}) {
  const text = (
    <div className="dive__text reveal">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
  const frame = (
    <figure className="dive__frame reveal">
      <Photo
        base={base}
        alt={alt}
        width={w}
        height={h}
        smWidth={smWidth}
        smSuffix={smSuffix}
        sizes="(max-width: 720px) 100vw, min(960px, 92vw)"
      />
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

function App() {
  useReveal()
  useDescent('a')

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '')
    if (!id) return
    const go = () => document.getElementById(id)?.scrollIntoView()
    go()
    const t = window.setTimeout(go, 50)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="site">
      <OceanLayers />

      <SiteNav page="home" />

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
              src="/logo-wordmark-light.webp"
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
              We partner with nonprofits, healthcare teams, and organisations
              doing social good. We care about the people on the other side of
              the screen—and we work through every problem properly before we
              build.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href="#contact">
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
          base="/photos/dive-surface"
          w={896}
          h={1024}
          smWidth={538}
          smSuffix="-sm"
          alt="One of us diving down through bright blue water, sunlight and bubbles streaming above."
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
              <h2 id="services-title">Five things, done with care.</h2>
            </div>
            <ol className="rows">
              {services.map((s, i) => (
                <li className="row reveal" key={s.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="row__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Dive
          variant="wide"
          base="/photos/dive-manta"
          w={1598}
          h={900}
          alt="One of us swimming over a reef while a large dark manta ray glides past."
          title="Fast, graceful, in no hurry to prove it."
        >
          That is the pace we want to work at. Quick where it counts, calm
          everywhere else.
        </Dive>

        <section className="approach" id="approach" aria-labelledby="approach-title">
          <div className="wrap">
            <Band m={1000} label="Midnight zone begins" note="No sunlight at all. Only what you bring down with you." />
            <div className="head reveal">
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

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <Band m={1800} label="Midnight zone" note="Proof in the water." />
            <div className="head reveal">
              <h2 id="work-title">Work that holds up.</h2>
            </div>
            <a className="case reveal" href="/work/">
              <div className="case__visual" aria-hidden="true">
                <span className="ring" />
                <span className="ring ring--b" />
                <span className="ring ring--c" />
                <p className="case__name">CVH</p>
              </div>
              <div className="case__body">
                <ul className="tags">
                  <li>Infrastructure</li>
                  <li>Azure</li>
                  <li>Healthcare</li>
                </ul>
                <h3>Canadian Virtual Hospice</h3>
                <p>
                  A multi-site palliative and grief ecosystem moved onto CVH’s own Azure—same public URLs, clearer
                  ownership, ongoing ops.
                </p>
                <span className="link">Read the case study &rarr;</span>
              </div>
            </a>
          </div>
        </section>

        <Dive
          variant="deep"
          base="/photos/dive-deep"
          w={1600}
          h={900}
          alt="One of us gliding through dark blue open water, lit from above."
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
                <h2 id="studio-title">People who care how deep it goes.</h2>
              </div>
              <div className="studio__text reveal">
                <p>
                  Kiera Dubé and Aazir Munir run Speedy Manta together. We have
                  spent years working while travelling the world—Africa, Asia,
                  and beyond—and that shaped who we choose to build with:
                  nonprofits, healthcare, and teams doing social good.
                </p>
                <p>
                  Kiera is a thoughtful UX designer and researcher who has
                  worked with Fortune 500 companies and start-ups. She brings
                  that craft to missions that need it most.
                </p>
                <p>
                  Aazir comes from physics and philosophy, then a career
                  building digital products and AI-powered tools. He is drawn
                  to the hardest question in the room, and to finding a clear,
                  honest way to answer it.
                </p>
                <p>
                  We give 5% of profits to causes that keep people and places
                  whole—and we keep our client list pointed the same way.
                </p>
              </div>
            </div>

            <People />

            <ul className="beliefs">
              {beliefs.map((b, i) => (
                <li className="reveal" key={b.title} style={{ transitionDelay: `${i * 90}ms` }}>
                  <h3>{b.title}</h3>
                  <p>{b.copy}</p>
                </li>
              ))}
            </ul>

            <Faq />
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <Band m={4000} label="The abyss begins" note="Crushing pressure, total dark. The few things that live here glow." />
            <h2 id="contact-title" className="reveal">
              Something worth going deep on?
            </h2>
            <a className="contact__mail reveal" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <p className="contact__note reveal">
              If you are a nonprofit, healthcare team, or organisation doing social good—tell us what you are trying to
              make happen. We reply personally.
            </p>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter homeHref="" />
    </div>
  )
}

export default App
