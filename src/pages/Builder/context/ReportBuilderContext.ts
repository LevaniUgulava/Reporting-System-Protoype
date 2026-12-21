import { createContext } from 'react'
import type { useReportBuilderState } from '@/pages/Builder/hooks/useReportBuilderState'

export type ReportBuilderValue = ReturnType<typeof useReportBuilderState>

export const ReportBuilderContext = createContext<ReportBuilderValue | null>(null)
