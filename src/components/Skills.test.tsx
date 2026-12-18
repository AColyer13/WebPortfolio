import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { skillBlocks } from '../data/portfolio'
import { Skills } from './Skills'

describe('Skills', () => {
  it('renders one tab per category with the first selected', () => {
    render(<Skills />)
    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((t) => t.textContent?.replace(/^\d+/, ''))).toEqual(
      skillBlocks.map((b) => b.title),
    )
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    for (const skill of skillBlocks[0].skills) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }
  })

  it('shows the clicked category in the panel', () => {
    render(<Skills />)
    const target = skillBlocks[4]
    fireEvent.click(screen.getByRole('tab', { name: new RegExp(target.title.replace(/[/()]/g, '.')) }))
    const panel = screen.getByRole('tabpanel')
    expect(panel).toHaveTextContent(target.title)
    for (const skill of target.skills) {
      expect(panel).toHaveTextContent(skill)
    }
  })

  it('moves between categories with the arrow keys', () => {
    render(<Skills />)
    const tabs = screen.getAllByRole('tab')
    fireEvent.keyDown(tabs[0], { key: 'ArrowDown' })
    expect(screen.getAllByRole('tab')[1]).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(screen.getAllByRole('tab')[1], { key: 'End' })
    expect(screen.getAllByRole('tab').at(-1)).toHaveAttribute('aria-selected', 'true')
  })

  it('lists projects that use the selected category', () => {
    render(<Skills />)
    // Frontend Engineering includes React, which MissionCtrl is built with.
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Used in')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('MissionCtrl')
  })

  it('contains essential core skills across modern stack', () => {
    const allSkills = skillBlocks.flatMap((b) => b.skills)
    for (const skill of ['React 19', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'Python', 'PostgreSQL', 'Docker']) {
      expect(allSkills).toContain(skill)
    }
  })
})
