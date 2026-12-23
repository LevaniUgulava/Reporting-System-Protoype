import type { ElementChangeHandler } from '@/pages/Builder/components/elements/types'
import type { ElementTemplate, ModuleKey, ReportElement } from '@/pages/Builder/types'

/** One visible element, ready for ElementRenderer. */
export interface ModuleElementView {
  template: ElementTemplate
  element: ReportElement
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
