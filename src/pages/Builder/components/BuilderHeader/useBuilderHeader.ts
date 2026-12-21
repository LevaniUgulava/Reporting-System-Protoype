import { REPORT_META } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'

export const useBuilderHeader = () => {
  const { undo, redo, canUndo, canRedo } = useReportBuilder()

  return { report: REPORT_META, undo, redo, canUndo, canRedo }
}
