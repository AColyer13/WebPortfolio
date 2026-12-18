import type { Project } from '../data/portfolio'

/** Spellings that refer to the same tool in skill names and project tech lists. */
const ALIASES: Record<string, string> = {
  postgresql: 'postgres',
  js: 'javascript',
  'vanilla js': 'javascript',
  'google gemini': 'gemini',
  'gemini ai': 'gemini',
}

function normalize(name: string): string {
  const key = name
    .trim()
    .toLowerCase()
    .replace(/\s+orm$/, '')
    .replace(/(\D)\d+$/, '$1')
    .replace(/\s+\d+$/, '')
    .trim()
  return ALIASES[key] ?? key
}

/** Every name a skill goes by: "Firebase / Firestore" → firebase, firestore;
 * "Auth.js (NextAuth)" → auth.js, nextauth; "React 19" → react. */
export function skillAliases(skill: string): string[] {
  return skill
    .split(/[/()&]/)
    .map((part) => normalize(part))
    .filter(Boolean)
}

/** Titles of the projects whose tech list names any of the given skills, in project order. */
export function projectsUsingSkills(skills: string[], projects: Project[]): string[] {
  const wanted = new Set(skills.flatMap(skillAliases))
  return projects
    .filter((project) =>
      project.tech.split(',').some((tech) => wanted.has(normalize(tech))),
    )
    .map((project) => project.title)
}
