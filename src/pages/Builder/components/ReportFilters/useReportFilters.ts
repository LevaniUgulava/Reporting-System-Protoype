import { selectActions, selectReport } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { DataFilter } from '@/pages/Builder/types'

export const useReportFilters = () => {
  const { filters } = useReportBuilderStore(selectReport)
  const { updateReport } = useReportBuilderStore(selectActions)

  return {
    filters,
    /** Filters without values do nothing, so they don't count. */
    activeCount: filters.filter((filter) => filter.values.length > 0).length,
    changeFilters: (next: DataFilter[]) => updateReport({ filters: next }),
  }
}
