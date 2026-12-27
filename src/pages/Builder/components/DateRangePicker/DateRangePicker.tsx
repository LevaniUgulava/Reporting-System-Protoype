import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { DateRangePickerProps } from '@/pages/Builder/components/DateRangePicker/types'
import { useDateRangePicker } from '@/pages/Builder/components/DateRangePicker/useDateRangePicker'

/** Any date range, or a whole month in one click. */
export const DateRangePicker = (props: DateRangePickerProps) => {
  const picker = useDateRangePicker(props)

  return (
    <Popover open={picker.isOpen} onOpenChange={picker.handleOpenChange}>
      <PopoverTrigger asChild>
        <Button id={props.id} type="button" variant="outline" className="h-10 w-full justify-start border-input font-normal">
          <CalendarIcon className="text-muted-foreground" />
          {picker.label}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-auto flex-col gap-2 p-3">
        <span aria-live="polite" className="text-xs text-muted-foreground">
          {picker.hint}
        </span>
        <Calendar
          mode="range"
          captionLayout="dropdown"
          weekStartsOn={1}
          month={picker.month}
          onMonthChange={picker.setMonth}
          startMonth={picker.firstMonth}
          endMonth={picker.lastDate}
          disabled={{ after: picker.lastDate }}
          selected={picker.selected}
          onSelect={(_range, day) => picker.handleDayClick(day)}
          className="p-0"
        />
        <Button type="button" variant="secondary" size="sm" onClick={picker.chooseWholeMonth}>
          {picker.wholeMonthLabel}
        </Button>
      </PopoverContent>
    </Popover>
  )
}
