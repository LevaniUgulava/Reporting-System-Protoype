import { ReportLanding } from '@/pages/Builder/components/preview/ReportLanding/ReportLanding'
import { usePreviewLanding } from '@/pages/Builder/pages/PreviewLanding/usePreviewLanding'

/** The draft's landing page inside the builder preview. */
export const PreviewLanding = () => {
  const landing = usePreviewLanding()

  return <ReportLanding {...landing} />
}
