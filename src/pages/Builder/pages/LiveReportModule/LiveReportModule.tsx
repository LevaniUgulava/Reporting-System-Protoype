import { Navigate } from 'react-router-dom'
import { ReportModulePage } from '@/pages/Builder/components/preview/ReportModulePage/ReportModulePage'
import { useLiveReportModule } from '@/pages/Builder/pages/LiveReportModule/useLiveReportModule'

/** One module of the live report. A module that isn't in it leads to the first page. */
export const LiveReportModule = () => {
  const { hasModule, page } = useLiveReportModule()

  return hasModule ? <ReportModulePage {...page} /> : <Navigate to={page.backTo} replace />
}
