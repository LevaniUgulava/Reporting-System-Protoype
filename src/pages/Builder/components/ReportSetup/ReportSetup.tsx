import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { DateRangePicker } from '@/pages/Builder/components/DateRangePicker/DateRangePicker'
import { FIELD, FIELD_HINT, FIELD_LABEL } from '@/pages/Builder/components/ReportSetup/const'
import { useReportSetup } from '@/pages/Builder/components/ReportSetup/useReportSetup'
import { COLUMN_HEADER } from '@/pages/Builder/const'
import { cn } from '@/utils/cn'

/** First step: name the report and choose its dates. The preview shows both right away. */
export const ReportSetup = () => {
  const setup = useReportSetup()

  return (
    <section aria-label="Name and period" className="flex min-w-0 flex-col gap-3">
      <div className={COLUMN_HEADER}>
        <span className="text-[15px] font-extrabold text-black">Name and period</span>
      </div>
      <Card className="gap-5 p-4.5 shadow-none">
        <div className={FIELD}>
          <label htmlFor="report-name" className={FIELD_LABEL}>
            Report name
          </label>
          <Input
            id="report-name"
            value={setup.title}
            placeholder={setup.titlePlaceholder}
            aria-invalid={!setup.hasTitle}
            aria-describedby="report-name-hint"
            onChange={setup.handleTitleChange}
            className="h-10"
          />
          <span id="report-name-hint" className={cn(FIELD_HINT, !setup.hasTitle && 'text-destructive')}>
            {setup.hasTitle ? 'The client sees this name.' : 'Write a name to continue.'}
          </span>
        </div>

        <div className={FIELD}>
          <label htmlFor="report-period" className={FIELD_LABEL}>
            Period
          </label>
          <DateRangePicker id="report-period" value={setup.period} lastDay={setup.lastDay} onChange={setup.changePeriod} />
          <span className={FIELD_HINT}>{setup.periodHint}</span>
        </div>

        <div className={cn(FIELD, '[&>[data-slot=native-select-wrapper]]:w-full')}>
          <label htmlFor="report-comparison" className={FIELD_LABEL}>
            Compare with
          </label>
          <NativeSelect
            id="report-comparison"
            value={setup.comparisonType}
            onChange={setup.handleComparisonChange}
            className="h-10"
          >
            {setup.comparisonOptions.map((option) => (
              <NativeSelectOption key={option.type} value={option.type}>
                {option.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        {setup.customRange && (
          <div className={FIELD}>
            <label htmlFor="report-comparison-dates" className={FIELD_LABEL}>
              Comparison dates
            </label>
            <DateRangePicker
              id="report-comparison-dates"
              value={setup.customRange}
              lastDay={setup.lastDay}
              onChange={setup.changeCustomRange}
            />
          </div>
        )}
      </Card>
    </section>
  )
}
