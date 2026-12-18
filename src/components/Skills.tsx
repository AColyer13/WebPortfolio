import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { projects, skillBlocks } from '../data/portfolio'
import { projectsUsingSkills } from '../utils/skills'
import { Section } from './Section'

/** How many project names to list before collapsing the rest into "+N more". */
const USED_IN_LIMIT = 6

const usedIn = skillBlocks.map((block) => projectsUsingSkills(block.skills, projects))

/**
 * Tech stack as a tabbed panel: categories down the left (a scrolling row on
 * phones), the selected category's tools and the projects that use them on
 * the right.
 */
export function Skills() {
  const [selected, setSelected] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const block = skillBlocks[selected]
  const projectNames = usedIn[selected]
  const shown = projectNames.slice(0, USED_IN_LIMIT)
  const hidden = projectNames.length - shown.length

  const select = (index: number) => {
    const next = (index + skillBlocks.length) % skillBlocks.length
    setSelected(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => select(selected + 1),
      ArrowRight: () => select(selected + 1),
      ArrowUp: () => select(selected - 1),
      ArrowLeft: () => select(selected - 1),
      Home: () => select(0),
      End: () => select(skillBlocks.length - 1),
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    move()
  }

  return (
    <Section id="skills" title="Tech Stack" variant="skills">
      <div className="stack-panel">
        <div className="stack-panel__tabs" role="tablist" aria-label="Skill categories">
          {skillBlocks.map((item, index) => (
            <button
              key={item.title}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={index === selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === selected ? 0 : -1}
              className="stack-tab"
              onClick={() => setSelected(index)}
              onKeyDown={onKeyDown}
            >
              <span className="stack-tab__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.title}
            </button>
          ))}
        </div>

        <div
          className="stack-panel__body"
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${selected}`}
          tabIndex={0}
        >
          <p className="stack-label m-0">{block.skills.length} tools</p>
          <h3 className="m-0 mt-(--space-1)">{block.title}</h3>

          <ul className="m-0 mt-(--space-5) flex list-none flex-wrap gap-(--space-2) p-0">
            {block.skills.map((skill) => (
              <li key={skill} className="stack-chip">
                {skill}
              </li>
            ))}
          </ul>

          {shown.length > 0 ? (
            <>
              <p className="stack-label m-0 mt-(--space-8)">Used in</p>
              <ul className="m-0 mt-(--space-2) flex list-none flex-wrap gap-(--space-2) p-0">
                {shown.map((title) => (
                  <li key={title} className="stack-chip stack-chip--project">
                    {title}
                  </li>
                ))}
                {hidden > 0 ? (
                  <li className="stack-chip stack-chip--project">+{hidden} more</li>
                ) : null}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
