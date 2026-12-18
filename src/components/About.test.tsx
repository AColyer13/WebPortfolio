import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { About } from './About'

describe('About', () => {
  it('renders the hero heading and intro copy', () => {
    render(<About />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Adam Colyer/,
    )
    expect(screen.getByText('Twin Cities, MN')).toBeInTheDocument()
    expect(
      screen.getByText(/full-stack engineer building ai-powered web apps/i),
    ).toBeInTheDocument()
  })

  it('does not depend on any FontAwesome class (replaced by Icon)', () => {
    const { container } = render(<About />)
    expect(container.querySelector('[class*="fa-"]')).toBeNull()
  })

  it('offers the resume as a downloadable link with a real filename', () => {
    const { container } = render(<About />)
    const links = container.querySelectorAll<HTMLAnchorElement>('a[download]')
    expect(links.length).toBeGreaterThan(0)
    const link = links[0]
    expect(link.getAttribute('download')).toMatch(/Adam_Colyer_Resume\.pdf$/)
    expect(link.getAttribute('href')).toContain('Adam_Colyer_Resume.pdf')
  })

  it('routes View projects through onNavigate so it clears the fixed header', () => {
    const onNavigate = vi.fn()
    render(<About onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole('link', { name: /view projects/i }))
    expect(onNavigate).toHaveBeenCalledWith('projects')
  })
})
