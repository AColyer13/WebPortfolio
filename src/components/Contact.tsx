import { useEffect, useRef, useState } from 'react'
import { primaryBtnClass } from '../utils/layoutClasses'
import { Icon } from './Icons'
import { Section } from './Section'

const CONTACT_EMAIL = 'adamcolyer@gmail.com'

/** Opens the visitor's default mail app with a subject filled in. */
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Hello from your portfolio')}`

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/colyeradam/',
  github: 'https://github.com/acolyer13',
} as const

/** Centered heading for the page's closing section. */
const CONTACT_HEADING_CLASS = 'flow-root mx-auto mb-(--section-heading-gap) max-w-[40rem] text-center'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copiedTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(copiedTimer.current), [])

  // mailto opens the visitor's default mail app, which may be unset on a PC
  // that only uses webmail, so the address can also be copied in one click.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(copiedTimer.current)
    copiedTimer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Section
      id="contact"
      title="Let's Connect"
      eyebrow="What's next?"
      variant="contact"
      className="contact-finale"
      headingClassName={CONTACT_HEADING_CLASS}
    >
      <div className="mx-auto flex max-w-[40rem] flex-col items-center gap-(--space-8) text-center">
        <p className="m-0 text-pretty text-fluid-2 text-text-muted">
          Open to full-stack engineering roles, consulting, and contract work. Reach out about a
          role or a project you&rsquo;re working on.
        </p>

        {/* One pill, two actions: the left half opens a mail app, the right half copies. */}
        <div className="split-btn split-btn--primary">
          <a href={MAILTO} className={`${primaryBtnClass} split-btn__main`}>
            <Icon name="envelope" aria-hidden="true" />
            Email me
          </a>
          <button
            type="button"
            className={`${primaryBtnClass} split-btn__side`}
            onClick={copyEmail}
            aria-label={copied ? 'Email address copied' : `Copy email address (${CONTACT_EMAIL})`}
            title={copied ? 'Copied!' : 'Copy email address'}
          >
            <Icon name={copied ? 'check' : 'copy'} aria-hidden="true" />
          </button>
        </div>

        <ul className="contact-socials" aria-label="Elsewhere">
          <li>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              title="LinkedIn"
            >
              <Icon name="linkedin" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              title="GitHub"
            >
              <Icon name="github" aria-hidden="true" />
            </a>
          </li>
        </ul>
        <p className="sr-only" aria-live="polite">
          {copied ? 'Email address copied to clipboard' : ''}
        </p>
      </div>
    </Section>
  )
}
