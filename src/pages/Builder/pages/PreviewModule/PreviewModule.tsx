import { ReportModulePage } from '@/pages/Builder/components/preview/ReportModulePage/ReportModulePage'
import { usePreviewModule } from '@/pages/Builder/pages/PreviewModule/usePreviewModule'

/** One module of the draft inside the builder preview. In the edit step its elements can be edited. */
export const PreviewModule = () => {
  const page = usePreviewModule()

  return <ReportModulePage {...page} />
}
