import type { ChangeEvent } from 'react'
import { FILTER_FIELD_LABELS } from '@/pages/Builder/components/FilterEditor/const'
import type { FilterEditorProps } from '@/pages/Builder/components/FilterEditor/types'
import { getFilterOptions } from '@/pages/Builder/sampleData/utils'
import type { DataFilter } from '@/pages/Builder/types'

export const useFilterEditor = ({ filters, fields, onChange }: FilterEditorProps) => {
  const update = (id: string, patch: Partial<DataFilter>) =>
    onChange(filters.map((filter) => (filter.id === id ? { ...filter, ...patch } : filter)))

  return {
    fieldOptions: fields.map((field) => ({ field, label: FILTER_FIELD_LABELS[field] })),
    rows: filters.map((filter) => ({
      ...filter,
      fieldLabel: FILTER_FIELD_LABELS[filter.field],
      options: getFilterOptions(filter.field),
      handleOperatorChange: ({ target }: ChangeEvent<HTMLSelectElement>) =>
        update(filter.id, { operator: target.value === 'is_not' ? 'is_not' : 'is' }),
      /** Another field has other values. */
      handleFieldChange: ({ target }: ChangeEvent<HTMLSelectElement>) => {
        const field = fields.find((option) => option === target.value)
        if (field) update(filter.id, { field, values: [] })
      },
      changeValues: (values: string[]) => update(filter.id, { values }),
      remove: () => onChange(filters.filter(({ id }) => id !== filter.id)),
    })),
    addFilter: () => onChange([...filters, { id: crypto.randomUUID(), field: fields[0], operator: 'is', values: [] }]),
  }
}
