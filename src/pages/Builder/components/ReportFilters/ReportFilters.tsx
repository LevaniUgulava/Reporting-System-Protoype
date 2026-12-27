import { ListFilter } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { REPORT_FILTER_FIELDS } from '@/pages/Builder/components/FilterEditor/const'
import { FilterEditor } from '@/pages/Builder/components/FilterEditor/FilterEditor'
import { useReportFilters } from '@/pages/Builder/components/ReportFilters/useReportFilters'
import { cn } from '@/utils/cn'

/** Toolbar button with the filters of the whole report. Elements also have their own. */
export const ReportFilters = () => {
  const { filters, activeCount, changeFilters } = useReportFilters()

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-bold transition-colors',
          activeCount > 0 ? 'border-red bg-red-tint text-red-dark' : 'border-border bg-white text-ink hover:border-gray-400',
        )}
      >
        <ListFilter aria-hidden="true" className="size-[15px]" />
        {activeCount > 0 ? `Filters (${activeCount})` : 'Filters'}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label="Report filters"
        className="flex max-h-(--radix-popover-content-available-height) w-80 flex-col gap-2.5 overflow-y-auto p-3"
      >
        <span className="text-sm font-bold text-ink">Filters for the whole report</span>
        <span className="text-[13px] text-muted-foreground">They apply to every element. The client sees them under the report name.</span>
        <FilterEditor filters={filters} fields={REPORT_FILTER_FIELDS} onChange={changeFilters} />
      </PopoverContent>
    </Popover>
  )
}
