import { useEffect, useState, type MouseEvent } from 'react'
import {
  applyTheme,
  oppositeTheme,
  readThemeMode,
  resolveTheme,
  syncThemeColor,
  themePreferenceForDom,
  toggleThemeMode,
  writeThemeMode,
  type ResolvedTheme,
  type ThemeMode,
} from '../theme/colorScheme'
import { containerClass } from '../utils/layoutClasses'
import { intentHandlers, prefetchSection } from '../utils/prefetch'
import { Icon, type IconKey } from './Icons'

interface NavbarProps {
  activeSection: string
  onNavigate: (section: string) => void
}

const base = import.meta.env.BASE_URL

/** 44×44 pt minimum — fine and coarse pointers. */
const iconBtnClass = 'btn btn-icon'

function useOsDark(): boolean {
  const [osDark, setOsDark] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => setOsDark(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return osDark
}

const THEME_ICON_CLASS =
  'h-[1rem] w-[1rem] shrink-0 text-[1rem] md:h-[1.125rem] md:w-[1.125rem] md:text-[1.125rem]'

function themeToggleIcon(mode: ThemeMode, effectiveTheme: ResolvedTheme): IconKey {
  if (mode === 'system') return 'monitor'
  return effectiveTheme === 'light' ? 'sun' : 'moon'
}

function themeToggleLabel(
  mode: ThemeMode,
  effectiveTheme: ResolvedTheme,
  osDark: boolean,
): string {
  const fixed = oppositeTheme(osDark)
  const fixedLabel = fixed === 'light' ? 'light' : 'dark'
  if (mode === 'system') {
    const systemLabel = effectiveTheme === 'light' ? 'light' : 'dark'
    return `Theme: System (${systemLabel}). Switch to ${fixedLabel}.`
  }
  const currentLabel = effectiveTheme === 'light' ? 'Light' : 'Dark'
  return `Theme: ${currentLabel}. Switch to system.`
}

/** Section links shown inline on wide headers. Contact gets its own button. */
const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
] as const

/** Work history lives on LinkedIn rather than in a section here. */
const EXPERIENCE_URL = 'https://www.linkedin.com/in/colyeradam/'

/**
 * Always-visible, thin top bar: name on the left; section links, theme toggle
 * and a Contact button on the right. Narrow screens drop the section links
 * (no hamburger) and keep only the name, theme toggle and Contact.
 */
export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [themeMode, setThemeMode] = useState(readThemeMode)
  const osDark = useOsDark()
  const effectiveTheme = resolveTheme(themeMode, osDark)
  const appliedTheme = themePreferenceForDom(themeMode, osDark)

  useEffect(() => {
    applyTheme(appliedTheme)
    syncThemeColor(effectiveTheme)
  }, [appliedTheme, effectiveTheme])

  useEffect(() => {
    writeThemeMode(themeMode)
  }, [themeMode])

  const themeToggleLabelText = themeToggleLabel(themeMode, effectiveTheme, osDark)
  const themeIcon = themeToggleIcon(themeMode, effectiveTheme)

  const cycleTheme = () => {
    setThemeMode((mode) => toggleThemeMode(mode))
  }

  const sectionLinkProps = (id: string) => ({
    href: `${base}#${id}`,
    ...intentHandlers(() => prefetchSection(id)),
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      onNavigate(id)
    },
  })

  return (
    <header className="site-header @container/site-header fixed inset-x-0 top-0 z-(--z-modal) w-full">
      <nav className="site-nav" aria-label="Primary">
        <div className={`${containerClass} flex items-center justify-between gap-(--space-3)`}>
          <a
            {...sectionLinkProps('about')}
            href={base}
            className="site-brand"
            aria-label="Adam Colyer, back to top"
          >
            <span aria-hidden="true">
              <span className="site-brand__bracket">&lt;</span>AC
              <span className="site-brand__bracket"> /&gt;</span>
            </span>
          </a>

          <div className="flex items-center gap-(--space-1)">
            <ul className="m-0 hidden list-none items-center p-0 @[48rem]/site-header:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    {...sectionLinkProps(item.id)}
                    className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={EXPERIENCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link gap-1"
                  aria-label="Experience on LinkedIn (opens in a new tab)"
                >
                  Experience
                  <span aria-hidden="true" className="text-[0.8em]">
                    &#8599;
                  </span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              className={iconBtnClass}
              onClick={cycleTheme}
              aria-label={themeToggleLabelText}
              title={themeToggleLabelText}
              data-tooltip={themeToggleLabelText}
            >
              <Icon name={themeIcon} className={THEME_ICON_CLASS} />
            </button>

            <a
              {...sectionLinkProps('contact')}
              className="btn btn-primary nav-contact"
              aria-current={activeSection === 'contact' ? 'location' : undefined}
            >
              Contact
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
