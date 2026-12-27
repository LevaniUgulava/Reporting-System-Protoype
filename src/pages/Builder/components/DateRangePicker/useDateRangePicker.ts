import { parseISO, startOfMonth, subYears } from 'date-fns'
import { useState } from 'react'
import { YEARS_BACK } from '@/pages/Builder/components/DateRangePicker/const'
import type { DateRangePickerProps } from '@/pages/Builder/components/DateRangePicker/types'
import { formatDay, formatPeriod, getMonthRange, toDates, toIsoDate } from '@/pages/Builder/reportPeriod/utils'
import type { DateRange } from '@/pages/Builder/types'

/** First click: the first day. Second click: the last day, which saves and closes. "Whole month" does it in one click. */
export const useDateRangePicker = ({ value, lastDay, onChange }: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  /** The first day, while the last one isn't chosen yet. */
  const [start, setStart] = useState<Date | null>(null)
  const [month, setMonth] = useState(() => toDates(value).from)
  const lastDate = parseISO(lastDay)

  const save = (range: DateRange) => {
    onChange(range)
    setStart(null)
    setIsOpen(false)
  }

  return {
    isOpen,
    month,
    setMonth,
    label: formatPeriod(value),
    selected: start ? { from: start, to: start } : toDates(value),
    hint: start ? `From ${formatDay(toIsoDate(start))}. Now choose the last day.` : 'Choose the first day.',
    wholeMonthLabel: `Whole month: ${formatPeriod(getMonthRange(month, lastDate))}`,
    lastDate,
    firstMonth: startOfMonth(subYears(lastDate, YEARS_BACK)),
    handleOpenChange: (next: boolean) => {
      setIsOpen(next)
      setStart(null)
      setMonth(toDates(value).from)
    },
    handleDayClick: (day: Date) => {
      if (!start) setStart(day)
      else save(day < start ? { from: toIsoDate(day), to: toIsoDate(start) } : { from: toIsoDate(start), to: toIsoDate(day) })
    },
    chooseWholeMonth: () => save(getMonthRange(month, lastDate)),
  }
}
