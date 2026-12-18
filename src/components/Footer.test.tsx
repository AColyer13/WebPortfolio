import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('shows the copyright line and a link to the source code', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent(/©\s*20\d\d Adam Colyer/)
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Source code' })).toHaveAttribute(
      'href',
      'https://github.com/AColyer13/WebPortfolio',
    )
  })

  it('never shows a year before 2027', () => {
    render(<Footer />)
    const year = Number(screen.getByRole('contentinfo').querySelector('time')?.textContent)
    expect(year).toBeGreaterThanOrEqual(2027)
  })
})
