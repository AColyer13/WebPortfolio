import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Contact } from './Contact'

describe('Contact', () => {
  it('offers email, LinkedIn and GitHub, with no message form', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { level: 2, name: "Let's Connect" })).toBeInTheDocument()
    expect(screen.getByText("What's next?")).toHaveClass('section-eyebrow')
    expect(screen.getByRole('link', { name: /^email me$/i }).getAttribute('href')).toMatch(
      /^mailto:adamcolyer@gmail\.com\?subject=/,
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      expect.stringContaining('linkedin.com'),
    )
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      expect.stringContaining('github.com'),
    )
    expect(document.querySelector('form, dialog')).toBeNull()
    // Phone stays on the résumé only — keep it off the public page.
    expect(screen.queryByText(/612/)).toBeNull()
  })

  it('keeps Email and copy together in one split button', () => {
    render(<Contact />)
    const email = screen.getByRole('link', { name: /^email me$/i })
    const copy = screen.getByRole('button', { name: /copy email address/i })
    expect(email.parentElement).toBe(copy.parentElement)
    expect(email.parentElement).toHaveClass('split-btn')
  })

  it('copies the email address for visitors without a mail app', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    render(<Contact />)
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))
    expect(writeText).toHaveBeenCalledWith('adamcolyer@gmail.com')
    expect(await screen.findByRole('button', { name: 'Email address copied' })).toBeInTheDocument()
  })

  it('stays quiet when the clipboard is unavailable', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'))
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    render(<Contact />)
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))
    await Promise.resolve()
    expect(screen.getByRole('button', { name: /copy email address/i })).toBeInTheDocument()
  })
})
