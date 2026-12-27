import type { ElementChangeHandler } from '@/pages/Builder/components/elements/types'
import type { ElementData } from '@/pages/Builder/sampleData/types'
import type { ModuleKey, Report, ReportElement, ReportModule } from '@/pages/Builder/types'

/** One visible element, ready for ElementRenderer. */
export interface ModuleElementView {
  key: string
  element: ReportElement
  data?: ElementData
  onChange?: ElementChangeHandler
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

export interface ReportModulePageProps {
  report: Report
  modules: ReportModule[]
  /** Saved numbers of a snapshot, by element key. Without them the elements get the latest ones. */
  data?: Record<string, ElementData>
  /** From the address. */
  moduleKey?: string
  /** The report's landing page. */
  backTo: string
  getModulePath: (moduleKey: string) => string
  isEdit?: boolean
  onElementChange?: (moduleKey: ModuleKey, elementKey: string, element: ReportElement, field?: string) => void
}
