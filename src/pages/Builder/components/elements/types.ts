import type { ElementContent, ElementTemplate } from '@/pages/Builder/types'

/**
 * Saves new content. `field` names the edited field (e.g. `item:c1:label`) so continuous
 * typing in one field becomes one undo step. Structural changes (add, remove) omit it.
 */
export type ElementChangeHandler = (content: ElementContent, field?: string) => void

/** Props every element component receives from ElementRenderer. */
export interface ElementProps {
  element: ElementTemplate
  content: ElementContent
  /** Edit controls show only when true: the builder's edit step. The hosted report never sets it. */
  isEdit?: boolean
  onChange?: ElementChangeHandler
}
