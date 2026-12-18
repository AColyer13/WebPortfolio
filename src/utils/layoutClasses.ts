/** Shared layout primitives used across sections. */
export const containerClass =
  'mx-auto w-full max-w-(--container-max) px-(--container-inline)'

export const sectionBlockClass = 'py-(--section-padding-y) [contain:layout]'

export const sectionContainerClass =
  'ps-[max(var(--container-inline),env(safe-area-inset-left,0px))] pe-[max(var(--container-inline),env(safe-area-inset-right,0px))]'

export const sectionHeadingClass =
  'flow-root mb-(--section-heading-gap) max-w-[40rem] text-start'

export const primaryBtnClass = 'btn btn-primary'

/** Secondary control — hairline surface, one accent primary per view. */
export const secondaryBtnClass = 'btn'

/** Timeline rows — separated by whitespace, not rules. */
export const cardClass = 'contain-[layout_style]'


export const portfolioCardClass =
  'card portfolio-item-inner flex w-full min-w-0 flex-col contain-[layout_style]'

/** Below-the-fold card thumbs — fixed crop box in Projects */
export const imgCardThumbClass =
  'mx-auto block h-full w-full max-w-full object-cover'
