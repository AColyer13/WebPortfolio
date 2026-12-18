import { containerClass, sectionBlockClass, sectionContainerClass } from '../utils/layoutClasses'

/** Shows 2027 at the earliest; from then on the year keeps itself current. */
const FIRST_YEAR = 2027

const SOURCE_URL = 'https://github.com/AColyer13/WebPortfolio'

export function Footer() {
  const year = Math.max(new Date().getFullYear(), FIRST_YEAR)
  return (
    <footer className={`border-t border-border-default bg-bg ${sectionBlockClass}`}>
      <div
        className={`${containerClass} ${sectionContainerClass} flex flex-wrap items-center justify-between gap-x-6 gap-y-2`}
      >
        <p className="m-0 text-copyright text-text-muted">
          &copy; <time dateTime={String(year)}>{year}</time> Adam Colyer
        </p>
        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hit-target text-copyright text-text-muted underline-offset-4 hover:text-text-default hover:underline"
        >
          Source code
        </a>
      </div>
    </footer>
  )
}
