import type { ElementChangeHandler } from '@/pages/Builder/components/elements/types'
import type { ElementContent, ElementTemplate, ModuleKey } from '@/pages/Builder/types'

/** One chosen element, ready for ElementRenderer. */
export interface ModuleElementView {
  element: ElementTemplate
  content: ElementContent
  onChange: ElementChangeHandler
}

export interface ModulePreviewView {
  key: ModuleKey
  /** Position as shown, e.g. "02". */
  number: string
  name: string
  question: string
  elements: ModuleElementView[]
}

/** Link to the previous or next module, e.g. "03 Funnel". */
export interface ModuleNavLink {
  label: string
  to: string
}
