import type { Report, ReportModule } from '@/pages/Builder/types'

export interface ReportLandingProps {
  report: Report
  modules: ReportModule[]
  getModulePath: (moduleKey: string) => string
  isEdit?: boolean
}
