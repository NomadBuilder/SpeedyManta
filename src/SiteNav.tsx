import { useEffect } from 'react'

const EMAIL = 'requests@speedymanta.com'

type Page = 'home' | 'process' | 'learn'

const PREFETCH = ['/', '/process/', '/learn/'] as const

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

  return (
    <header className="nav">
      <a
        className="nav__brand"
        href={home ? '#top' : '/'}
        aria-label={home ? 'Speedy Manta, back to top' : 'Speedy Manta, home'}
        onPointerEnter={() => prefetch('/')}
      >
        <img src="/logo-mark-light.webp" alt="" width={36} height={39} decoding="async" />
        <span className="nav__name">Speedy Manta</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a href={home ? '#services' : '/#services'}>Services</a>
        <a
          href="/process/"
          aria-current={page === 'process' ? 'page' : undefined}
          onPointerEnter={() => prefetch('/process/')}
        >
          Process
        </a>
        <a
          href="/learn/"
          aria-current={page === 'learn' ? 'page' : undefined}
          onPointerEnter={() => prefetch('/learn/')}
        >
          How we learn
        </a>
        <a href={home ? '#faq' : '/#faq'}>FAQ</a>
        <a className="nav__cta" href={`mailto:${EMAIL}`}>
          Start<span className="nav__cta-more"> a project</span>
        </a>
      </nav>
    </header>
  )
}
