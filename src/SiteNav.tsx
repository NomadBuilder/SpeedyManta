const EMAIL = 'requests@speedymanta.com'

type Page = 'home' | 'process' | 'learn'

export function SiteNav({ page }: { page: Page }) {
  const home = page === 'home'
  return (
    <header className="nav">
      <a
        className="nav__brand"
        href={home ? '#top' : '/'}
        aria-label={home ? 'Speedy Manta, back to top' : 'Speedy Manta, home'}
      >
          <img src="/logo-mark-light.webp" alt="" width={36} height={39} decoding="async" />
        <span className="nav__name">Speedy Manta</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a href={home ? '#services' : '/#services'}>Services</a>
        <a href="/process/" aria-current={page === 'process' ? 'page' : undefined}>
          Process
        </a>
        <a href="/learn/" aria-current={page === 'learn' ? 'page' : undefined}>
          Learn
        </a>
        <a href={home ? '#faq' : '/#faq'}>FAQ</a>
        <a className="nav__cta" href={`mailto:${EMAIL}`}>
          Start<span className="nav__cta-more"> a project</span>
        </a>
      </nav>
    </header>
  )
}
