import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('renders each section link once, with Contact as a button-styled link', () => {
    render(<Navbar activeSection="about" onNavigate={vi.fn()} />)
    for (const label of ['About', 'Projects', 'Skills']) {
      expect(screen.getAllByRole('link', { name: label })).toHaveLength(1)
    }
    const contact = screen.getByRole('link', { name: 'Contact' })
    expect(contact).toHaveClass('btn')
    expect(contact.getAttribute('href')).toMatch(/#contact$/)
  })

  it('sends Experience to LinkedIn in a new tab', () => {
    render(<Navbar activeSection="about" onNavigate={vi.fn()} />)
    const link = screen.getByRole('link', { name: /experience on linkedin/i })
    expect(link.getAttribute('href')).toContain('linkedin.com')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('marks the active section', () => {
    render(<Navbar activeSection="projects" onNavigate={vi.fn()} />)
    const projects = screen.getByRole('link', { name: 'Projects' })
    expect(projects).toHaveClass('active')
    expect(projects).toHaveAttribute('aria-current', 'location')
  })

  it('has no hamburger menu', () => {
    render(<Navbar activeSection="about" onNavigate={vi.fn()} />)
    expect(document.querySelector('[popovertarget]')).toBeNull()
    expect(document.querySelector('[popover]')).toBeNull()
  })

  it('shows the <AC /> mark while keeping the full name for screen readers', () => {
    render(<Navbar activeSection="about" onNavigate={vi.fn()} />)
    const brand = screen.getByRole('link', { name: /adam colyer, back to top/i })
    expect(brand.textContent?.replace(/\s+/g, ' ').trim()).toBe('<AC />')
  })

  it('routes the brand and Contact through onNavigate', () => {
    const onNavigate = vi.fn()
    render(<Navbar activeSection="about" onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole('link', { name: /adam colyer, back to top/i }))
    fireEvent.click(screen.getByRole('link', { name: 'Contact' }))
    expect(onNavigate.mock.calls).toEqual([['about'], ['contact']])
  })
})
