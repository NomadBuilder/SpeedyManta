import { useState } from 'react'
import './b.css'

const EMAIL = 'requests@speedymanta.com'

type FaqItem = {
  q: string
  a: string
  href?: string
  hrefLabel?: string
}

const faqs: FaqItem[] = [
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
    q: 'Who do you work with?',
    a: 'We focus on nonprofits, healthcare, and organisations doing social good. For nonprofits we also offer sliding-scale pricing, and pro bono in special cases—same depth of care.',
    href: '/nonprofits/',
    hrefLabel: 'How we work with mission-led teams',
  },
]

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
          <p>UX designer and researcher — Fortune 500 and start-up craft, aimed at missions that matter.</p>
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
        <h2 id="faq-title" className="faq__title">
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
              <p itemProp="text">
                {f.a}
                {f.href ? (
                  <>
                    {' '}
                    <a className="link" href={f.href}>
                      {f.hrefLabel ?? f.href}
                    </a>
                  </>
                ) : null}
              </p>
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
