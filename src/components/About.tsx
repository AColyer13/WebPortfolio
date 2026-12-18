import { withBase } from '../utils/baseUrl'
import {
  containerClass,
  primaryBtnClass,
  secondaryBtnClass,
  sectionContainerClass,
} from '../utils/layoutClasses'
import { HeroVortex } from './HeroVortex'
import { Icon } from './Icons'

const base = import.meta.env.BASE_URL
const RESUME_PATH = 'files/Adam_Colyer_Resume.pdf'
const RESUME_FILENAME = 'Adam_Colyer_Resume.pdf'
const resumeUrl = withBase(RESUME_PATH)
/** Equal-width stacked CTAs on phones; natural width side by side from sm up. */
const ctaWidthClass = 'w-full max-w-xs sm:w-auto sm:max-w-none'
const HERO_LINE = 'Full-stack engineer building AI-powered web apps, after five years selling software.'

/** Full-screen, centered intro. `onNavigate` offsets jumps for the fixed header. */
export function About({ onNavigate }: { onNavigate?: (section: string) => void }) {
  return (
    <section id="about" className="hero-about [contain:layout]">
      <HeroVortex />
      <div className={`${containerClass} ${sectionContainerClass} relative`}>
        <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-(--space-4) text-center">
          <p className="hero-eyebrow">Twin Cities, MN</p>

          <h1 className="hero-title">Hi, I&rsquo;m Adam Colyer.</h1>

          <p className="m-0 max-w-[36rem] text-pretty text-fluid-3 text-text-muted">
            {HERO_LINE}
          </p>

          <div className="mt-(--space-4) flex w-full flex-wrap items-center justify-center gap-2">
            <a href={resumeUrl} className={`${primaryBtnClass} ${ctaWidthClass}`} download={RESUME_FILENAME}>
              <Icon name="file-alt" aria-hidden />
              Download resume
            </a>
            <a
              href={`${base}#projects`}
              className={`${secondaryBtnClass} ${ctaWidthClass}`}
              onClick={(e) => {
                if (!onNavigate) return
                e.preventDefault()
                onNavigate('projects')
              }}
            >
              View projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
