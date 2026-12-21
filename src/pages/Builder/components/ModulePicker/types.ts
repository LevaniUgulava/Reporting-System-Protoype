import type { ModuleKey, ModulePickerItem } from '@/pages/Builder/types'

export interface ModulePickerProps {
  items: ModulePickerItem[]
  onToggle: (key: ModuleKey) => void
}
