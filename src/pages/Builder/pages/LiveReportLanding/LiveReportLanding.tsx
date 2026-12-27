import { ReportLanding } from '@/pages/Builder/components/preview/ReportLanding/ReportLanding'
import { useLiveReportLanding } from '@/pages/Builder/pages/LiveReportLanding/useLiveReportLanding'

/** First page of the live report. */
export const LiveReportLanding = () => {
  const landing = useLiveReportLanding()

  return <ReportLanding {...landing} />
}
