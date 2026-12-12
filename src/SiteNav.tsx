import { useEffect, useId, useState } from 'react'

type Page = 'home' | 'process' | 'learn' | 'nonprofits'

const PREFETCH = ['/', '/process/', '/learn/', '/nonprofits/'] as const

function prefetch(href: string) {
  if (typeof document === 'undefined') return
  const abs = new URL(href, window.location.origin).pathname
  if (abs === window.location.pathname) return
  if (document.querySelector(`link[data-prefetch="${abs}"]`)) return
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.href = href
  link.as = 'document'
  link.dataset.prefetch = abs
  document.head.appendChild(link)
}

export function SiteNav({ page }: { page: Page }) {
  const home = page === 'home'
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const navId = useId()

  useEffect(() => {
    const run = () => {
      for (const href of PREFETCH) prefetch(href)
    }
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(run, { timeout: 1800 })
      return () => w.cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(run, 900)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 560px)')
    const sync = () => {
      setMobile(mq.matches)
      if (!mq.matches) setOpen(false)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const panelInert = mobile && !open

  return (
    <header className={`nav${open ? ' nav--open' : ''}`}>
      <a
        className="nav__brand"
        href={home ? '#top' : '/'}
        aria-label={home ? 'Speedy Manta, back to top' : 'Speedy Manta, home'}
        onPointerEnter={() => prefetch('/')}
        onClick={close}
      >
        <img src="/logo-mark-light.webp" alt="" width={36} height={39} decoding="async" />
        <span className="nav__name">Speedy Manta</span>
      </a>

      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls={navId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav__toggle-bars" aria-hidden="true" />
      </button>

      <div className="nav__scrim" onClick={close} aria-hidden="true" />

      <nav
        id={navId}
        className="nav__links"
        aria-label="Primary"
        inert={panelInert || undefined}
      >
        <a href={home ? '#services' : '/#services'} onClick={close}>
          Services
        </a>
        <a
          href="/process/"
          aria-current={page === 'process' ? 'page' : undefined}
          onPointerEnter={() => prefetch('/process/')}
          onClick={close}
        >
          Process
        </a>
        <a
          href="/learn/"
          aria-current={page === 'learn' ? 'page' : undefined}
          onPointerEnter={() => prefetch('/learn/')}
          onClick={close}
        >
          Why us
        </a>
        <a
          href="/nonprofits/"
          aria-current={page === 'nonprofits' ? 'page' : undefined}
          onPointerEnter={() => prefetch('/nonprofits/')}
          onClick={close}
        >
          Nonprofits
        </a>
        <a className="nav__cta" href={home ? '#contact' : '/#contact'} onClick={close}>
          Start<span className="nav__cta-more"> a project</span>
        </a>
      </nav>
    </header>
  )
}
