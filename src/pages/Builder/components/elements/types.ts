import type { ElementData } from '@/pages/Builder/sampleData/types'
import type { ElementDetail, ReportElement } from '@/pages/Builder/types'

/**
 * Saves the edited element. `field` names the edited field (e.g. `detail:<id>:labelEn`) so continuous
 * typing in one field becomes one undo step. Structural changes (add, remove) omit it.
 */
export type ElementChangeHandler = (element: ReportElement, field?: string) => void

/** Props every element component receives from ElementRenderer. */
export interface ElementProps {
  /** The report's own copy: what the user edits. */
  element: ReportElement
  /** The numbers to draw. Never saved in the element. */
  data: ElementData
  /** Short name of the compared period, e.g. "Sep". */
  comparedWith: string
  /** Edit controls show only when true: the builder's edit step. The hosted report never sets it. */
  isEdit?: boolean
  onChange?: ElementChangeHandler
}

/** Changes one detail. `field` merges continuous typing into one undo step. */
export type DetailChangeHandler = (id: string, patch: Partial<ElementDetail>, field?: string) => void
