import { describe, expect, it } from 'vitest'
import type { Project } from '../data/portfolio'
import { projectsUsingSkills, skillAliases } from './skills'

function project(title: string, tech: string): Project {
  return { id: 0, title, tech, description: '', imageUrl: '' }
}

describe('skillAliases', () => {
  it('splits combined names and drops version numbers and ORM suffixes', () => {
    expect(skillAliases('Firebase / Firestore')).toEqual(['firebase', 'firestore'])
    expect(skillAliases('Auth.js (NextAuth)')).toEqual(['auth.js', 'nextauth'])
    expect(skillAliases('React 19')).toEqual(['react'])
    expect(skillAliases('Prisma ORM')).toEqual(['prisma'])
    expect(skillAliases('HTML5 / CSS3')).toEqual(['html', 'css'])
  })
})

describe('projectsUsingSkills', () => {
  const projects = [
    project('A', 'React, Firebase'),
    project('B', 'Next.js, Postgres'),
    project('C', 'Python, Gemini AI'),
    project('D', 'HTML, CSS, Vanilla JS'),
  ]

  it('matches project tech against skill names and aliases, in project order', () => {
    expect(projectsUsingSkills(['React 19', 'PostgreSQL'], projects)).toEqual(['A', 'B'])
    expect(projectsUsingSkills(['Google Gemini'], projects)).toEqual(['C'])
    expect(projectsUsingSkills(['HTML5 / CSS3'], projects)).toEqual(['D'])
  })

  it('returns nothing when no project uses the skills', () => {
    expect(projectsUsingSkills(['Docker'], projects)).toEqual([])
  })
})
