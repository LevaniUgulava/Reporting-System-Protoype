import type { ElementTemplate, ReportElement } from '@/pages/Builder/types'

/**
 * Saves the edited element. `field` names the edited field (e.g. `bar:c1:label`) so continuous
 * typing in one field becomes one undo step. Structural changes (add, remove) omit it.
 */
export type ElementChangeHandler = (element: ReportElement, field?: string) => void

/** Props every element component receives from ElementRenderer. */
export interface ElementProps {
  /** The fixed template: key and type. */
  template: ElementTemplate
  /** The report's own copy: what the user edits. */
  element: ReportElement
  /** Edit controls show only when true: the builder's edit step. The hosted report never sets it. */
  isEdit?: boolean
  onChange?: ElementChangeHandler
}
