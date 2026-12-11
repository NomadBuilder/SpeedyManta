import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import './App.css'
import './process.css'
import { Band, OceanLayers, useDescent, useReveal } from './ocean'
import {
  BuildPipeline,
  CostOfChange,
  DiscoveryMap,
  DiveProfile,
  MockupDiagram,
  QaMatrix,
  SpecDiagram,
  SupportLoop,
  WireframeDiagram,
} from './ProcessDiagrams'

const EMAIL = 'requests@speedymanta.com'

const CALL_HREF =
  `mailto:${EMAIL}?subject=${encodeURIComponent('20-minute intro call')}` +
  `&body=${encodeURIComponent(
    "Hi Speedy Manta,\n\nI'd like to book a 20-minute intro call.\n\nWhat I'm trying to make happen:\n\nWhere I'm based / best times:\n\nThanks,\n",
  )}`

type Stage = {
  id: string
  n: number
  name: string
  short: string
  depth: number
  zone: string
  note: string
  question: string
  lead: string[]
  does: string[]
  gets: string[]
  needs: string[]
  refuse: string
  diagram: ReactNode
  caption: string
}

const stages: Stage[] = [
  {
    id: 'diligence',
    n: 1,
    name: 'Due (Deep) Diligence',
    short: 'Diligence',
    depth: 150,
    zone: 'Descent',
    note: 'Before anything is drawn, we find out what is actually true.',
    question: 'Are we solving the right problem?',
    lead: [
      'Most projects go wrong before the first screen exists: a vague brief, a hidden constraint, a stakeholder nobody asked. We spend the first stretch listening, reading and measuring, so everything after it stands on evidence instead of assumption.',
      'This is the cheapest place to be wrong, and the most valuable place to be thorough.',
    ],
    does: [
      'Interview stakeholders about what success means to each of them, and where they disagree.',
      'Talk to the people who will actually use it, and watch how they cope today.',
      'Audit what exists: the current site or product, content, analytics, search queries and support tickets.',
      'Review the technical landscape: hosting, integrations, data, security and accessibility obligations.',
      'Look at competitors and neighbours to see what people already expect.',
      'Agree the few measurable outcomes the project will be judged by.',
    ],
    gets: [
      'A discovery report in plain language',
      'A problem statement with goals and measures',
      'A register of risks, constraints and open questions',
      'A recommended scope, including what to leave out',
    ],
    needs: [
      'Access to analytics, the current site and hosting',
      'An hour with the people who know the work best',
      'Introductions to a few real users, if you can',
    ],
    refuse: 'We will not quote a build on a guess. If diligence says the project should be smaller, or different, or not happen at all, we will tell you.',
    diagram: <DiscoveryMap />,
    caption: 'Six streams of evidence, one shared picture of what is true.',
  },
  {
    id: 'specs',
    n: 2,
    name: 'Functional Specs',
    short: 'Specs',
    depth: 500,
    zone: 'Descent',
    note: 'Now it has to be precise. What exactly must it do?',
    question: 'What exactly must it do, and how will we know?',
    lead: [
      'Diligence tells us what matters. The functional spec turns that into precise, testable behaviour: what the system does, for whom, in which situations, and how we will know it works.',
      'We write it in plain language so everyone on your team can read it, challenge it and sign it off. A spec only the developers understand is not doing its job.',
    ],
    does: [
      'Write user stories for each role and goal.',
      'Map the structure: sitemap, content model, roles and permissions.',
      'Define behaviour including the awkward cases: empty states, errors, slow connections, unusual data.',
      'Specify integrations and the data that moves between systems.',
      'Set the non-functional requirements: speed, accessibility, security, SEO and supported browsers.',
      'Write acceptance criteria, the checklist QA will later test against, and rank everything must, should or could.',
    ],
    gets: [
      'The functional specification',
      'Sitemap and content model',
      'A prioritised user story map',
      'Acceptance criteria for every feature',
      'A phased plan with estimates',
    ],
    needs: [
      'Review and sign-off on the spec',
      'Decisions on priorities and trade-offs',
      'Named owners for content and approvals',
    ],
    refuse: 'Ambiguity is the most expensive thing in software. If a sentence in the spec can be read two ways, it is not finished.',
    diagram: <SpecDiagram />,
    caption: 'Structure on the left, testable behaviour on the right.',
  },
  {
    id: 'wireframes',
    n: 3,
    name: 'Wireframes',
    short: 'Wireframes',
    depth: 1000,
    zone: 'Descent',
    note: 'No sunlight at all. Only structure and words.',
    question: 'Does the structure make sense to the people using it?',
    lead: [
      'Wireframes are deliberately plain: grey boxes, real words, no colour. That is the point. With no styling to distract us, we can argue about the only thing that matters at this stage: what is on the page, in what order, and what happens when you tap it.',
      'We design the key journeys first, then the screens, and we put them in front of real people before anyone gets attached to them.',
    ],
    does: [
      'Sketch the key flows first, then the screens inside them.',
      'Use real headlines and content instead of placeholder text.',
      'Design for the smallest screen first, then expand.',
      'Annotate each screen: its purpose, behaviours and states.',
      'Link them into a clickable prototype.',
      'Test with a handful of real users on real tasks, then revise.',
    ],
    gets: [
      'Low-fidelity wireframes for every key screen and state',
      'A clickable prototype',
      'Usability test notes and the changes they led to',
      'Updated specs where testing taught us something',
    ],
    needs: [
      'Feedback on structure and priorities, not on colour',
      'Real content, or the people who can supply it',
      'A few people to test with, if you can introduce them',
    ],
    refuse: 'We do not choose colours or fonts yet. Structure first, so nobody is picking between two things that look good when only one of them works.',
    diagram: <WireframeDiagram />,
    caption: 'Plain on purpose: three screens, three decisions.',
  },
  {
    id: 'mockups',
    n: 4,
    name: 'Mockups',
    short: 'Mockups',
    depth: 2000,
    zone: 'Descent',
    note: 'Cold and quiet. This is where it gets its skin.',
    question: 'What will it look and feel like?',
    lead: [
      'Now the structure gets its character. Mockups are high-fidelity designs of what you will ship: brand, typography, colour, imagery and motion, drawn at the real sizes it will be used at.',
      'We design a system, not a set of pictures. The build is consistent because the design is, and your team can extend it later without us.',
    ],
    does: [
      'Build the design system: colour, type, spacing and reusable components.',
      'Design every screen at real breakpoints: phone, tablet and desktop.',
      'Design the states people forget: hover, focus, loading, empty and error.',
      'Check contrast and accessibility as we go, not at the end.',
      'Prototype the key motion and interactions.',
      'Review with you in focused rounds, with feedback gathered into one voice.',
    ],
    gets: [
      'High-fidelity designs for every screen and state',
      'A design system and component library',
      'Interaction and motion notes',
      'Exported assets and a developer handoff',
    ],
    needs: [
      'Brand assets and imagery',
      'One consolidated set of feedback per round',
      'A clear decision-maker for sign-off',
    ],
    refuse: 'A beautiful design that fails the contrast check, or breaks on a small phone, is unfinished.',
    diagram: <MockupDiagram />,
    caption: 'A real design, plus the system underneath it.',
  },
  {
    id: 'build',
    n: 5,
    name: 'Build',
    short: 'Build',
    depth: 4000,
    zone: 'Bottom time',
    note: 'The bottom of the dive. Because the thinking is done, this part is fast.',
    question: 'Is it real yet, and is it right?',
    lead: [
      'This is bottom time: the stretch where most of the making happens. Because the thinking is already done, it is quick. You see working software early, in a live preview you can click, and then we sharpen it in short, honest loops.',
      'You will never wait weeks for a surprise. Every loop ends with something you can use and react to.',
    ],
    does: [
      'Set up the foundations first: repository, environments, hosting and automated deployment from day one.',
      'Build in vertical slices, each one a complete piece of the product that works end to end.',
      'Review every change, and write automated tests for the things that must never break.',
      'Demo on a live link at the end of every loop and fold in your feedback.',
      'Build speed, accessibility and security in as we go, not bolted on after.',
      'Wire up analytics so we can measure from the first day of launch.',
    ],
    gets: [
      'Working software on a live preview throughout',
      'Source code in your own repository',
      'Documentation and runbooks',
      'Training for the people who will run it',
      'Analytics tracking implemented and verified',
    ],
    needs: [
      'Quick answers when we have questions',
      'Content, on time',
      'One point of contact who can decide',
    ],
    refuse: 'We do not disappear for six weeks and come back with a surprise.',
    diagram: <BuildPipeline />,
    caption: 'Small slices go round this loop until the product is done.',
  },
  {
    id: 'qa',
    n: 6,
    name: 'QA',
    short: 'QA',
    depth: 1500,
    zone: 'Ascent',
    note: 'Coming up, carefully. A safety stop before the surface.',
    question: 'Does it hold up in the real world?',
    lead: [
      'We test throughout the build, so QA is not a final inspection. It is the deliberate, systematic pass at the end: the safety stop on the way up, where we check everything against the acceptance criteria written back in the functional spec.',
      'It is also where your team gets hands-on. Nobody should meet the finished product for the first time on launch day.',
    ],
    does: [
      'Test every acceptance criterion from the functional spec.',
      'Check real browsers and devices: desktop and mobile, Chrome, Safari, Firefox, iOS and Android.',
      'Audit accessibility: keyboard use, screen readers, contrast and reduced motion.',
      'Measure performance: load speed, image weight, caching and Core Web Vitals.',
      'Review security: dependencies, headers, forms, authentication, secrets and backups.',
      'Check content and search basics: metadata, redirects, links and structured data.',
      'Rehearse the launch, including how to roll back, and run acceptance testing with your team.',
    ],
    gets: [
      'A test report: what passed, what we fixed, and what we knowingly left',
      'Accessibility and performance results',
      'A launch plan with a rollback',
      'A clear go or no-go',
    ],
    needs: [
      'Your team testing it, on real tasks',
      'Fast decisions on anything we find',
      'Sign-off to launch',
    ],
    refuse: 'We will not launch something we would not want to depend on ourselves.',
    diagram: <QaMatrix />,
    caption: 'Every journey, on every device, before anyone else sees it.',
  },
  {
    id: 'support',
    n: 7,
    name: 'Support',
    short: 'Support',
    depth: 600,
    zone: 'Surface interval',
    note: 'Back in the light, but still watching.',
    question: 'How does it stay good?',
    lead: [
      'Launch is where the relationship really starts. Real people use it, real data arrives, and things change. Support is how the work stays fast, safe and improving, instead of slowly decaying.',
      'We stay close to the thing we built, so nobody has to explain the system to a stranger when something goes wrong.',
    ],
    does: [
      'Monitor uptime, errors, speed and security.',
      'Keep dependencies patched, and test the backups.',
      'Read the analytics with you: what is working, and what is not.',
      'Fix issues quickly and explain them in plain language.',
      'Ship improvements in small, steady batches.',
      'Keep the documentation current and train new people on your team.',
      'Plan the next phase from evidence, not from guesses.',
    ],
    gets: [
      'Monitoring and alerts',
      'Regular reporting in plain language',
      'Maintenance and security updates',
      'A prioritised improvement backlog',
      'People who already know your system',
    ],
    needs: [
      'Tell us when something feels off',
      'A regular conversation about what is next',
    ],
    refuse: 'Nobody should be nervous about messaging the people who built it.',
    diagram: <SupportLoop />,
    caption: 'A loop, not a handover.',
  },
]

const principles = [
  {
    t: 'Decisions are cheapest on paper',
    c: 'Changing your mind in a conversation costs a conversation. Changing it in the finished product costs rework. So we do the hard thinking first.',
  },
  {
    t: 'Every stage earns the next',
    c: 'Each step produces something you can read, react to and sign off. Nothing is a black box, and nothing is built on something unchecked.',
  },
  {
    t: 'Evidence over opinion',
    c: 'Including ours. We test with real people and measure real behaviour, and we change course when the evidence says to.',
  },
]

const callSteps = [
  { t: 'You tell us what you are trying to make happen', c: 'Not a brief or a spec. Just the situation, in your own words.' },
  { t: 'We ask the awkward questions', c: 'The ones that decide whether a project goes well: who it is for, what success looks like, what is in the way.' },
  { t: 'We tell you honestly if we are the right fit', c: 'And if we are, what the first step would look like. No pitch deck, no pressure.' },
]

const starts = [
  { n: 'Step 0', t: 'Intro call', c: '20 minutes. We listen, you decide if we are worth a second conversation.' },
  { n: 'Step 1', t: 'Discovery sprint', c: 'A scoped first engagement, so you can see how we think before committing to a build.' },
  { n: 'Then', t: 'Decide together', c: 'You leave with a report and a clear recommendation, whatever you decide next.' },
]

function useActiveStage() {
  const [active, setActive] = useState('diligence')
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.stage!)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return active
}

function ListBlock({ title, items, tone }: { title: string; items: string[]; tone?: 'does' | 'gets' | 'needs' }) {
  return (
    <div className={`pcard pcard--${tone ?? 'does'} reveal`}>
      <h4>{title}</h4>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}

function StageSection({ s }: { s: Stage }) {
  return (
    <section className="pstep" id={s.id} data-stage={s.id} aria-labelledby={`${s.id}-title`}>
      <div className="wrap">
        <Band m={s.depth} label={`${s.zone}`} note={s.note} />
        <div className="pstep__head reveal">
          <span className="pstep__n" aria-hidden="true">
            {String(s.n).padStart(2, '0')}
          </span>
          <div>
            <p className="kicker">
              Step {s.n} of {stages.length}
            </p>
            <h2 id={`${s.id}-title`}>{s.name}</h2>
            <p className="pstep__q">{s.question}</p>
          </div>
        </div>

        <div className="pstep__grid">
          <div className="pstep__prose reveal">
            {s.lead.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <blockquote className="refuse">
              <span className="refuse__k">What we will not skip</span>
              {s.refuse}
            </blockquote>
          </div>
          <figure className="panel reveal">
            <div className="diagram">{s.diagram}</div>
            <figcaption>{s.caption}</figcaption>
          </figure>
        </div>

        <div className="pcards">
          <ListBlock title="What we do" items={s.does} tone="does" />
          <ListBlock title="What you get" items={s.gets} tone="gets" />
          <ListBlock title="What we need from you" items={s.needs} tone="needs" />
        </div>
      </div>
    </section>
  )
}

function Process() {
  useReveal()
  useDescent('a', 200)
  const active = useActiveStage()

  return (
    <div className="site site--process">
      <OceanLayers />

      <header className="nav">
        <a className="nav__brand" href="/" aria-label="Speedy Manta, home">
          <img src="/logo-mark-light.png" alt="" width={36} height={39} />
          <span className="nav__name">Speedy Manta</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          <a href="/#services">Services</a>
          <a href="/process/" aria-current="page">
            Process
          </a>
          <a href="/learn/">How we learn</a>
          <a className="nav__cta" href={CALL_HREF}>
            Book<span className="nav__cta-more"> a call</span>
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="phero" id="top" aria-labelledby="phero-title">
          <div className="wrap">
            <p className="kicker">How we work</p>
            <h1 id="phero-title">
              Seven steps down.
              <br />
              <em>Then a calm way back up.</em>
            </h1>
            <p className="phero__lede">
              Every project we take on follows the same path, the way a dive does. We descend slowly and deliberately
              through the thinking, spend our bottom time building, and come back up carefully, with everything checked.
              Here is how we think through each step.
            </p>
            <div className="hero__actions">
              <a className="btn btn--glow" href={CALL_HREF}>
                Book a 20-minute intro call
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn btn--outline" href="#diligence">
                Follow the dive
              </a>
            </div>
            <figure className="panel panel--wide phero__dive reveal">
              <div className="diagram diagram--wide">
                <DiveProfile />
              </div>
              <figcaption>The shape of a project: think first while changes are cheap, build fast, then prove it and keep it healthy.</figcaption>
            </figure>
          </div>
        </section>

        <section className="why" id="why" aria-labelledby="why-title">
          <div className="wrap">
            <Band m={60} label="Sunlight zone" note="Why we spend so long before we build anything." />
            <div className="why__grid">
              <div className="reveal">
                <p className="kicker">Why this order</p>
                <h2 id="why-title">The deeper we go first, the faster we move after.</h2>
              </div>
              <p className="why__lede reveal">
                The cost of changing your mind climbs with every stage. Plenty of teams start building on day one and
                discover the real questions in week six. We would rather find them while the answer is still a
                conversation.
              </p>
            </div>
            <figure className="panel panel--wide why__chart reveal">
              <div className="diagram diagram--wide">
                <CostOfChange />
              </div>
              <figcaption>Illustrative, not measured: the shape is what matters.</figcaption>
            </figure>
            <ul className="principles">
              {principles.map((p, i) => (
                <li className="reveal" key={p.t} style={{ transitionDelay: `${i * 90}ms` }}>
                  <h3>{p.t}</h3>
                  <p>{p.c}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <nav className="stepper" aria-label="Project steps">
          <ol>
            {stages.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'step' : undefined}>
                  <span>{String(s.n).padStart(2, '0')}</span>
                  {s.short}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {stages.map((s) => (
          <StageSection key={s.id} s={s} />
        ))}

        <section className="intro" id="intro-call" aria-labelledby="intro-title">
          <div className="wrap">
            <Band m={300} label="Heading back up" note="You can see the light from here. This is where it starts." />
            <div className="intro__grid">
              <div className="reveal">
                <p className="kicker">How a project starts</p>
                <h2 id="intro-title">Start with a 20-minute call.</h2>
                <p className="intro__lede">
                  The best way to find out whether we are right for each other is to talk. It is short, and you do not
                  need to prepare anything.
                </p>
                <a className="btn btn--glow intro__cta" href={CALL_HREF}>
                  Book a 20-minute intro call
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <p className="intro__small">
                  Opens an email to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We reply personally and suggest a time that
                  works for both of us, wherever in the world we are.
                </p>
              </div>
              <ol className="callsteps">
                {callSteps.map((c, i) => (
                  <li className="reveal" key={c.t} style={{ transitionDelay: `${i * 100}ms` }}>
                    <span>{i + 1}</span>
                    <div>
                      <h3>{c.t}</h3>
                      <p>{c.c}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <ol className="starts">
              {starts.map((s, i) => (
                <li className="reveal" key={s.t} style={{ transitionDelay: `${i * 100}ms` }}>
                  <span className="starts__n">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.c}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pend" aria-labelledby="pend-title">
          <div className="wrap">
            <h2 id="pend-title" className="reveal">
              Something worth going deep on?
            </h2>
            <div className="pend__actions reveal">
              <a className="btn btn--glow" href={CALL_HREF}>
                Book a 20-minute intro call
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn btn--outline" href="/#contact">
                Send an enquiry
              </a>
            </div>
            <p className="pend__note reveal">
              Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We reply personally.
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <p className="foot__name">Speedy Manta</p>
          <div className="foot__meta">
            <a href="/process/">Process</a>
            <a href="/learn/">How we learn</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="/">speedymanta.com</a>
            <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Process
