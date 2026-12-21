import { useContext } from 'react'
import { ReportBuilderContext } from '@/pages/Builder/context/ReportBuilderContext'

/** Reads the shared report state. Only works inside ReportBuilderProvider (the Builder route). */
export const useReportBuilder = () => {
  const value = useContext(ReportBuilderContext)
  if (!value) throw new Error('useReportBuilder must be used inside ReportBuilderProvider')
  return value
}
