import type { ElementData } from '@/pages/Builder/sampleData/types'
import type { Report, ReportModule } from '@/pages/Builder/types'

/** What the pages of a live report or a snapshot draw. */
export interface LiveReportContext {
  report: Report
  modules: ReportModule[]
  /** Only a snapshot has saved numbers. */
  data?: Record<string, ElementData>
  /** The first page; module pages are below it. */
  path: string
}
