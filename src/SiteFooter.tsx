const EMAIL = 'requests@speedymanta.com'

type FooterProps = {
  /** Prefix for in-page home anchors (e.g. `/` when not on home). */
  homeHref?: '/' | ''
}

export function SiteFooter({ homeHref = '/' }: FooterProps) {
  const services = homeHref === '' ? '#services' : `${homeHref}#services`
  const faq = homeHref === '' ? '#faq' : `${homeHref}#faq`

  return (
    <footer className="foot">
      <div className="wrap foot__inner">
        <div className="foot__brand">
          <p className="foot__name">Speedy Manta</p>
          <p className="foot__give">5% of profits to causes that keep people and places whole.</p>
        </div>
        <div className="foot__meta">
          <a href={services}>Services</a>
          <a href="/process/">Process</a>
          <a href="/work/">Work</a>
          <a href="/learn/">Why us</a>
          <a href="/nonprofits/">Mission-led</a>
          <a href={faq}>FAQ</a>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Terms</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p>&copy; {new Date().getFullYear()} Speedy Manta</p>
        </div>
      </div>
    </footer>
  )
}
