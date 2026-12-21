import { useModuleSelection } from '@/pages/Builder/hooks/useModuleSelection'
import { useReportModules } from '@/pages/Builder/hooks/useReportModules'

/** Report-under-construction state shared by every Builder screen (through ReportBuilderContext). */
export const useReportBuilderState = () => {
  const report = useReportModules()
  const selection = useModuleSelection(report.modules)

  return { ...report, selectedKey: selection.selectedKey, select: selection.select }
}
