import './App.css'
import './legal.css'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

const EMAIL = 'requests@speedymanta.com'
const UPDATED = '13 December 2026'

type Doc = 'privacy' | 'terms'

function PrivacyBody() {
  return (
    <>
      <p>
        Speedy Manta (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a remote digital studio. This notice explains what we
        collect when you use{' '}
        <a href="https://speedymanta.com/">speedymanta.com</a> or contact us, and how we handle it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details</strong> you send through the contact form or email — typically name, email address,
          and your message.
        </li>
        <li>
          <strong>Basic technical data</strong> that hosting and security tools may log (for example IP address, browser
          type, and pages requested) to keep the site running and safe.
        </li>
        <li>
          <strong>Optional analytics</strong> if enabled on the site (for example Microsoft Clarity) to understand how
          pages are used. Those tools may set cookies or similar identifiers under their own policies.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use enquiry details to reply to you and run projects if we work together. We do not sell personal information.
        We do not use your message content for advertising.
      </p>

      <h2>Who processes it</h2>
      <ul>
        <li>
          Contact form submissions are handled by{' '}
          <a href="https://formspree.io/" target="_blank" rel="noreferrer">
            Formspree
          </a>{' '}
          and delivered to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </li>
        <li>The website is hosted on infrastructure that may process access logs as part of normal delivery.</li>
        <li>Email providers process messages you send to or receive from us.</li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        Enquiry emails and form records are kept as long as needed to respond and, if we work together, for the life of
        the project and ordinary business records afterward. You can ask us to delete a message thread where we are not
        legally required to keep it.
      </p>

      <h2>Your choices</h2>
      <p>
        Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> to ask what we hold about you, correct it, or request deletion of
        an enquiry that is not needed for an active project or legal obligation.
      </p>

      <h2>Children</h2>
      <p>The site is aimed at organisations and adults. We do not knowingly collect information from children.</p>

      <h2>Changes</h2>
      <p>
        We may update this page from time to time. The &ldquo;Last updated&rdquo; date above will change when we do.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </>
  )
}

function TermsBody() {
  return (
    <>
      <p>
        These terms cover use of <a href="https://speedymanta.com/">speedymanta.com</a> and general enquiries to Speedy
        Manta. Project work is governed by a separate proposal, statement of work, or contract we agree with you.
      </p>

      <h2>Who we are</h2>
      <p>
        Speedy Manta is a remote studio run by Kiera Dubé and Aazir Munir. We partner with nonprofits, healthcare teams,
        and organisations doing social good. Contact:{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>The website</h2>
      <p>
        Site content is for information. We aim to keep it accurate, but it is not a binding offer, legal advice, or a
        guarantee of availability, pricing, or outcomes. Services, process, and capacity can change.
      </p>

      <h2>Enquiries</h2>
      <p>
        Sending a form or email does not create a client relationship. We may decline work that is outside our mission
        focus or capacity. Replies are personal and may take a few business days.
      </p>

      <h2>Projects</h2>
      <p>
        Scope, fees, timelines, IP, confidentiality, and payment terms for paid or pro bono work live in the written
        agreement for that engagement. If anything on this site conflicts with that agreement, the agreement wins.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not misuse the site (for example scraping that harms the service, attempting unauthorized access, or sending
        abusive or unlawful content through the form). We may block access that threatens the site or other users.
      </p>

      <h2>Third-party links and tools</h2>
      <p>
        Links to other sites (and tools such as Formspree) are outside our control. Their terms and privacy practices
        apply when you use them.
      </p>

      <h2>Limitation</h2>
      <p>
        To the fullest extent allowed by law, Speedy Manta is not liable for indirect or consequential loss arising from
        use of this website or reliance on its content. Nothing here limits liability that cannot be limited under
        applicable law.
      </p>

      <h2>Governing law</h2>
      <p>
        These website terms are governed by the laws of Ontario, Canada, unless a project agreement says otherwise.
        Courts in Ontario have non-exclusive jurisdiction over disputes about the site.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </>
  )
}

export function Legal({ doc }: { doc: Doc }) {
  const title = doc === 'privacy' ? 'Privacy' : 'Terms of use'
  const Body = doc === 'privacy' ? PrivacyBody : TermsBody

  return (
    <div className="site legal-page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav page="legal" />
      <main id="main" className="legal">
        <div className="wrap">
          <div className="legal__column">
            <p className="legal__kicker">Speedy Manta</p>
            <h1>{title}</h1>
            <p className="legal__updated">Last updated {UPDATED}</p>
            <div className="legal__body">
              <Body />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default Legal
