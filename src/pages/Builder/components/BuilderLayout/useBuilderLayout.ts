import { BUILDER_GRID } from '@/pages/Builder/components/BuilderLayout/const'
import { selectActions, selectDevice, selectStep } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useBuilderLayout = () => {
  const step = useReportBuilderStore(selectStep)
  const device = useReportBuilderStore(selectDevice)
  const { setDevice } = useReportBuilderStore(selectActions)

  const isTemplateStep = step === 'template'

  return {
    isTemplateStep,
    device,
    setDevice,
    /** Two columns only while the workspace is shown; in the edit step the preview is alone. */
    gridClassName: isTemplateStep ? BUILDER_GRID[device] : undefined,
  }
}
