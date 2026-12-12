import { useState } from 'react'
import './b.css'

const EMAIL = 'requests@speedymanta.com'

export const serviceDetails: string[][] = [
  ['Marketing sites and content platforms', 'Web apps and internal dashboards', 'Accessibility and performance', 'CMS setup and a clean handover'],
  ['Research and interviews', 'Flows, wireframes and prototypes', 'Design systems', 'Usability testing'],
  ['Tracking plans and setup', 'Dashboards and reporting', 'Experiment design', 'Privacy-aware measurement'],
  ['Hosting and cloud setup', 'Security and backups', 'Monitoring and uptime', 'Migrations without drama'],
  ['Security reviews', 'Hardening and secure defaults', 'Access and dependency hygiene', 'Monitoring that catches trouble early'],
]

const engagements = [
  {
    title: 'Discovery sprint',
    copy: 'A short, focused dive to understand the problem, the people and a sensible first scope. You leave with a clear plan whether or not we build it.',
  },
  {
    title: 'Project build',
    copy: 'A defined piece of work, built in short loops with you in the room. Working software early, then sharpened.',
  },
  {
    title: 'Ongoing partnership',
    copy: 'A steady rhythm of improvements, measurement and care after launch, so the work keeps getting better.',
  },
]

const water = [
  { title: 'Surfing', copy: 'Reading a wave before you commit. Patience, then a burst of speed.' },
  { title: 'Kitesurfing', copy: 'Wind, timing and constant small corrections. Fast only works when it is controlled.' },
  { title: 'Free diving', copy: 'Slow breath, calm under pressure, nothing to do but pay attention.' },
  { title: 'Whales and dolphins', copy: 'Humpbacks, blue whales and dolphins. A good reminder of how small the problem in front of us usually is.' },
]

const reading = [
  { title: 'Longer attention', copy: 'A book asks for hours, not seconds. That habit is the same one a hard problem needs.' },
  { title: 'Better questions', copy: 'The more we read, the faster we spot what is really being asked underneath the brief.' },
  { title: 'Borrowed experience', copy: 'Other people spent years learning things. We get to start from there.' },
]

const faqs = [
  {
    q: 'Who will I be working with?',
    a: 'The people whose names are on the door. You talk to us directly, from the first call to long after launch.',
  },
  {
    q: 'Where are you based?',
    a: 'We work remotely, and have for years while travelling. We are used to working clearly and calmly across time zones.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the scope. A discovery sprint gives you a clear plan and timeline before you commit to a build.',
  },
  {
    q: 'What tools and technology do you use?',
    a: 'Whatever fits the problem and the team who will run it, rather than the other way around.',
  },
  {
    q: 'Do you work with nonprofits?',
    a: 'Yes. We care about work that helps people, and we hold every project to the same standard of care, whoever it is for.',
  },
]

const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const spines = Array.from({ length: 100 }, (_, i) => ({
  h: 58 + Math.round(rnd(i, 1) * 40),
  w: 7 + Math.round(rnd(i, 2) * 8),
  hue: 165 + Math.round(rnd(i, 3) * 75),
  l: 26 + Math.round(rnd(i, 4) * 28),
}))

export function ServiceIncludes({ index }: { index: number }) {
  return (
    <ul className="includes">
      {serviceDetails[index].map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export function Engagements() {
  return (
    <div className="engage">
      <div className="head reveal">
        <h3 className="engage__title">Start small, or go deep.</h3>
      </div>
      <ol className="engage__grid">
        {engagements.map((e, i) => (
          <li className="reveal" key={e.title} style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="engage__n">{String(i + 1).padStart(2, '0')}</span>
            <h4>{e.title}</h4>
            <p>{e.copy}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function InTheWater() {
  return (
    <section className="water-life" id="water" aria-labelledby="water-title">
      <div className="wrap">
        <div className="head reveal">
          <h2 id="water-title">The ocean is where we recharge and think.</h2>
        </div>
        <ul className="activities">
          {water.map((a, i) => (
            <li className="reveal" key={a.title} style={{ transitionDelay: `${i * 80}ms` }}>
              <h3>{a.title}</h3>
              <p>{a.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Shelf({ band }: { band: React.ReactNode }) {
  return (
    <section className="shelf" id="shelf" aria-labelledby="shelf-title">
      <div className="wrap">
        {band}
        <div className="shelf__head">
          <div className="reveal">
            <h2 id="shelf-title">We read a lot.</h2>
          </div>
          <div className="shelf__text reveal">
            <p>
              Between us we get through about a hundred books a year. It shows up in how we
              ask questions, and in how long we are willing to stay with one.
            </p>
            <p className="shelf__goodreads">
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
          </div>
        </div>

        <div className="spines reveal" aria-hidden="true">
          {spines.map((s, i) => (
            <i
              key={i}
              style={{
                height: `${s.h}%`,
                width: s.w,
                background: `hsl(${s.hue} 45% ${s.l}%)`,
              }}
            />
          ))}
        </div>
        <p className="spines__cap reveal">
          <strong>≈100</strong> books a year, between us
        </p>

        <ul className="reading">
          {reading.map((r, i) => (
            <li className="reveal" key={r.title} style={{ transitionDelay: `${i * 90}ms` }}>
              <h3>{r.title}</h3>
              <p>{r.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function People() {
  return (
    <ul className="people">
      <li className="person reveal">
        <picture>
          <source type="image/webp" srcSet="/people/kiera.webp" />
          <img
            src="/people/kiera.jpg"
            alt="Portrait of Kiera Dubé"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div>
          <h3>Kiera Dubé</h3>
          <p>UX designer and researcher — Fortune 500 companies and start-ups.</p>
        </div>
      </li>
      <li className="person reveal" style={{ transitionDelay: '90ms' }}>
        <picture>
          <source type="image/webp" srcSet="/people/aazir.webp" />
          <img
            src="/people/aazir.jpg"
            alt="Portrait of Aazir Munir"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div>
          <h3>Aazir Munir</h3>
          <p>
            Products and AI tools, from a background in physics and philosophy.{' '}
            <a className="link" href="https://aazirmunir.com" target="_blank" rel="noreferrer">
              aazirmunir.com ↗
            </a>
          </p>
        </div>
      </li>
    </ul>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="head reveal">
        <h2 id="faq-title" className="engage__title">
          Questions we get asked.
        </h2>
      </div>
      <ul className="faq__list reveal">
        {faqs.map((f, i) => (
          <li key={f.q} className={open === i ? 'is-open' : ''} itemScope itemType="https://schema.org/Question">
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span itemProp="name">{f.q}</span>
              <i aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id={`faq-${i}`}
              role="region"
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
            >
              <p itemProp="text">{f.a}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

const ENQUIRY_ENDPOINT = 'https://formspree.io/f/mgayannk'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function EnquiryForm() {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [about, setAbout] = useState('')
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const subject = `Project enquiry${name ? ` from ${name}` : ''}`
  const body = `${about}\n\n${name}${from ? `\n${from}` : ''}`
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (trap) return
    if (!ENQUIRY_ENDPOINT) {
      window.location.href = mailto
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email: from, message: about, _subject: subject }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="enquiry enquiry--done" role="status">
        <p className="enquiry__thanks">Thank you{name ? `, ${name.split(' ')[0]}` : ''}.</p>
        <p>Your message is on its way to us. We reply personally, usually within a couple of days.</p>
      </div>
    )
  }

  return (
    <form className="enquiry reveal" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </label>
      <label>
        <span>Your email</span>
        <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" required />
      </label>
      <label className="enquiry__wide">
        <span>What are you trying to make happen?</span>
        <textarea rows={4} value={about} onChange={(e) => setAbout(e.target.value)} required />
      </label>
      <input
        className="enquiry__trap"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
      />
      <div className="enquiry__wide enquiry__foot">
        <button className="btn btn--glow" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send it over'} <span aria-hidden="true">→</span>
        </button>
        {status === 'error' ? (
          <p className="enquiry__error" role="alert">
            That did not go through. <a href={mailto}>Email us instead</a> or write to {EMAIL}.
          </p>
        ) : (
          <p>
            {ENQUIRY_ENDPOINT
              ? 'We reply personally.'
              : 'This opens your email app with the message ready to send.'}
          </p>
        )}
      </div>
    </form>
  )
}
