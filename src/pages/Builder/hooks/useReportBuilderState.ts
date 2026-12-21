import { useBuilderStep } from '@/pages/Builder/hooks/useBuilderStep'
import { useModuleSelection } from '@/pages/Builder/hooks/useModuleSelection'
import { usePreviewDevice } from '@/pages/Builder/hooks/usePreviewDevice'
import { useReportModules } from '@/pages/Builder/hooks/useReportModules'

/** Report-under-construction state shared by every Builder screen (through ReportBuilderContext). */
export const useReportBuilderState = () => {
  const report = useReportModules()
  const selection = useModuleSelection(report.modules)
  const flow = useBuilderStep()
  const preview = usePreviewDevice()

  /** Step 2 gets the full width, so the preview switches to desktop. */
  const startEditing = () => {
    flow.setStep('edit')
    preview.setDevice('desktop')
  }

  const backToTemplate = () => flow.setStep('template')

  return {
    ...report,
    selectedKey: selection.selectedKey,
    select: selection.select,
    step: flow.step,
    isEdit: flow.isEdit,
    isClientView: flow.isClientView,
    toggleClientView: flow.toggleClientView,
    startEditing,
    backToTemplate,
    device: preview.device,
    setDevice: preview.setDevice,
  }
}
