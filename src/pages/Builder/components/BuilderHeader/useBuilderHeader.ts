import { REPORT_META } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'

export const useBuilderHeader = () => {
  const { undo, redo, canUndo, canRedo, step, modules, startEditing, backToTemplate } = useReportBuilder()

  return {
    report: REPORT_META,
    undo,
    redo,
    canUndo,
    canRedo,
    isTemplateStep: step === 'template',
    /** Editing needs at least one module. */
    canGoNext: modules.length > 0,
    goNext: startEditing,
    goBack: backToTemplate,
  }
}
