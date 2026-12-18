import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from './App'
import { SECTION_IDS } from './utils/sections'

describe('App', () => {
  it('renders a skip link to main content', () => {
    render(<App />)
    const skip = screen.getByRole('link', { name: /skip to main content/i })
    expect(skip).toHaveAttribute('href', '#main-content')
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
  })

  it('renders sections in the required DOM order', async () => {
    const { container } = render(<App />)
    await waitFor(() => {
      const main = container.querySelector('#main-content')!
      const ids = [...main.querySelectorAll('section')].map((el) => el.id)
      expect(ids).toEqual([...SECTION_IDS])
    })
  })
})
