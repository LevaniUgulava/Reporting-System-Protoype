import type { ChangeEvent } from 'react'
import { COMPARISON_LABELS } from '@/pages/Builder/reportPeriod/const'
import { formatDay, formatPeriod, getComparisonRange, getDefaultTitle } from '@/pages/Builder/reportPeriod/utils'
import { selectActions, selectHasTitle, selectReport } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { ComparisonType, DateRange } from '@/pages/Builder/types'

const COMPARISON_TYPES: ComparisonType[] = ['previous', 'last_year', 'custom']

/** First step: the report's name, its period and what the period is compared with. */
export const useReportSetup = () => {
  const report = useReportBuilderStore(selectReport)
  const hasTitle = useReportBuilderStore(selectHasTitle)
  const { updateReport } = useReportBuilderStore(selectActions)
  const { period, comparison } = report

  return {
    title: report.title,
    hasTitle,
    titlePlaceholder: getDefaultTitle(report.clientMark, period),
    period,
    lastDay: report.dataDate,
    periodHint: `Data is available up to ${formatDay(report.dataDate)}.`,
    comparisonType: comparison.type,
    comparisonOptions: COMPARISON_TYPES.map((type) => ({
      type,
      label: type === 'custom' ? COMPARISON_LABELS.custom : `${COMPARISON_LABELS[type]} (${formatPeriod(getComparisonRange({ period, comparison: { type } }))})`,
    })),
    /** Null unless the dates are chosen by hand. */
    customRange: comparison.type === 'custom' ? comparison.range : null,
    handleTitleChange: (event: ChangeEvent<HTMLInputElement>) => updateReport({ title: event.target.value }),
    changePeriod: (next: DateRange) => updateReport({ period: next }),
    /** Custom dates start from the dates compared until now. */
    handleComparisonChange: (event: ChangeEvent<HTMLSelectElement>) => {
      const type = COMPARISON_TYPES.find((option) => option === event.target.value)
      if (type) updateReport({ comparison: type === 'custom' ? { type, range: getComparisonRange(report) } : { type } })
    },
    changeCustomRange: (range: DateRange) => updateReport({ comparison: { type: 'custom', range } }),
  }
}
