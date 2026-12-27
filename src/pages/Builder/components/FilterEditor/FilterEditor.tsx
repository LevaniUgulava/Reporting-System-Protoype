import { ListFilter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { FILTER_VALUE, OPERATOR_LABELS } from '@/pages/Builder/components/FilterEditor/const'
import type { FilterEditorProps } from '@/pages/Builder/components/FilterEditor/types'
import { useFilterEditor } from '@/pages/Builder/components/FilterEditor/useFilterEditor'

/** Filters of the whole report or of one element, e.g. "Without" "Campaign": Store Traffic. All of them apply together. */
export const FilterEditor = (props: FilterEditorProps) => {
  const { rows, fieldOptions, addFilter } = useFilterEditor(props)

  return (
    <div className="flex flex-col items-start gap-2">
      {rows.map((row) => (
        <div key={row.id} role="group" aria-label={`Filter: ${row.fieldLabel}`} className="flex w-full flex-col gap-2 rounded-lg border border-border p-2">
          <div className="flex items-center gap-1.5">
            <NativeSelect size="sm" aria-label="Only or without" value={row.operator} onChange={row.handleOperatorChange} className="text-[13px]">
              <NativeSelectOption value="is">{OPERATOR_LABELS.is}</NativeSelectOption>
              <NativeSelectOption value="is_not">{OPERATOR_LABELS.is_not}</NativeSelectOption>
            </NativeSelect>
            <NativeSelect size="sm" aria-label="Filter by" value={row.field} onChange={row.handleFieldChange} className="text-[13px]">
              {fieldOptions.map((option) => (
                <NativeSelectOption key={option.field} value={option.field}>
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove filter: ${row.fieldLabel}`} onClick={row.remove} className="ml-auto">
              <X />
            </Button>
          </div>
          <ToggleGroup
            type="multiple"
            variant="outline"
            size="sm"
            spacing={1}
            aria-label={`${row.fieldLabel} values`}
            value={row.values}
            onValueChange={row.changeValues}
            className="flex-wrap"
          >
            {row.options.map((option) => (
              <ToggleGroupItem key={option.value} value={option.value} className={FILTER_VALUE}>
                {option.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {row.values.length === 0 && <span className="text-xs text-muted-foreground">Choose at least one. Until then nothing is filtered.</span>}
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addFilter} className="border-dashed border-input shadow-none">
        <ListFilter />
        Add filter
      </Button>
    </div>
  )
}
