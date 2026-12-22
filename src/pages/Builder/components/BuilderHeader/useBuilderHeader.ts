import { REPORT } from '@/pages/Builder/const'
import {
  selectActions,
  selectCanRedo,
  selectCanUndo,
  selectHasModules,
  selectStep,
} from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useBuilderHeader = () => {
  const canUndo = useReportBuilderStore(selectCanUndo)
  const canRedo = useReportBuilderStore(selectCanRedo)
  const step = useReportBuilderStore(selectStep)
  /** Editing needs at least one module. */
  const canGoNext = useReportBuilderStore(selectHasModules)
  const { undo, redo, startEditing, backToTemplate } = useReportBuilderStore(selectActions)

  return {
    report: REPORT,
    undo,
    redo,
    canUndo,
    canRedo,
    isTemplateStep: step === 'template',
    canGoNext,
    goNext: startEditing,
    goBack: backToTemplate,
  }
}
