import type { DateRange } from '@/pages/Builder/types'

export interface DateRangePickerProps {
  id: string
  value: DateRange
  /** Later days can't be chosen. */
  lastDay: string
  onChange: (range: DateRange) => void
}
