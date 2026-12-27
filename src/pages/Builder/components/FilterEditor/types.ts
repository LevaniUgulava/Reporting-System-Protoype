import type { DataFilter, FilterField } from '@/pages/Builder/types'

export interface FilterEditorProps {
  filters: DataFilter[]
  /** What can be filtered here. */
  fields: FilterField[]
  onChange: (filters: DataFilter[]) => void
}
