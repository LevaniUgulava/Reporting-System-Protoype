import type { ModuleKey } from '@/pages/Builder/types'

export interface ModulePickerItem {
  key: ModuleKey
  name: string
  question: string
  /** 1-based position in the report, or null when not picked. */
  position: number | null
}

export interface ModulePickerProps {
  items: ModulePickerItem[]
  onToggle: (key: ModuleKey) => void
}
