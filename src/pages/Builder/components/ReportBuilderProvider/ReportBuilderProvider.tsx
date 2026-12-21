import { ReportBuilderContext } from '@/pages/Builder/context/ReportBuilderContext'
import type { ReportBuilderProviderProps } from '@/pages/Builder/components/ReportBuilderProvider/types'
import { useReportBuilderState } from '@/pages/Builder/hooks/useReportBuilderState'

/** Keeps the report state alive while moving between the editor and module previews. */
export const ReportBuilderProvider = ({ children }: ReportBuilderProviderProps) => {
  const value = useReportBuilderState()

  return <ReportBuilderContext value={value}>{children}</ReportBuilderContext>
}
