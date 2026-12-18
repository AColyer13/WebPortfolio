import { useEffect, useLayoutEffect, useState } from 'react'
import {
  getActiveSectionId,
  getHeldSection,
  headerScrollInset,
  holdSectionWhileLayoutSettles,
  isSectionId,
  scrollToSection,
  syncLocationHashWithActiveSection,
  type SectionId,
} from '../utils/sections'

interface UseSectionNavigationResult {
  activeSection: SectionId
  navigateToSection: (section: string) => void
}

/**
 * Scroll-spy + section jumps for the always-visible fixed header. Keeps
 * `--header-offset` in sync with the header's measured height so the page
 * content and section scroll targets clear it.
 */
export function useSectionNavigation(): UseSectionNavigationResult {
  const [activeSection, setActiveSection] = useState<SectionId>('about')

  useLayoutEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!header) return

    const syncOffset = () => {
      document.documentElement.style.setProperty(
        '--header-offset',
        `${headerScrollInset(header)}px`,
      )
    }

    syncOffset()

    const hash = window.location.hash.replace(/^#/, '')
    let releaseHold = () => {}
    if (!hash) {
      window.scrollTo(0, 0)
      requestAnimationFrame(() => window.scrollTo(0, 0))
    } else if (isSectionId(hash)) {
      scrollToSection(hash, header)
      releaseHold = holdSectionWhileLayoutSettles(hash, header)
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync from DOM geometry after layout
    setActiveSection(getActiveSectionId(header))

    const observer = new ResizeObserver(() => {
      syncOffset()
      setActiveSection(getActiveSectionId(header))
    })
    observer.observe(header)
    window.addEventListener('resize', syncOffset)

    void document.fonts?.ready?.then(() => {
      syncOffset()
      // Only correct a near-top offset; never yank a user who already scrolled.
      if (!window.location.hash && window.scrollY < 40) window.scrollTo(0, 0)
    })

    return () => {
      releaseHold()
      observer.disconnect()
      window.removeEventListener('resize', syncOffset)
    }
  }, [])

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!header) return

    const update = () => {
      const held = getHeldSection()
      if (held) {
        setActiveSection(held)
        return
      }
      const active = getActiveSectionId(header)
      setActiveSection(active)
      syncLocationHashWithActiveSection(active)
    }

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          update()
          ticking = false
        })
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
    }
  }, [])

  const navigateToSection = (section: string) => {
    const header = document.querySelector<HTMLElement>('.site-header')
    const target: SectionId = isSectionId(section) ? section : 'about'
    if (header) scrollToSection(target, header)
    setActiveSection(target)
    syncLocationHashWithActiveSection(target)
  }

  return { activeSection, navigateToSection }
}

