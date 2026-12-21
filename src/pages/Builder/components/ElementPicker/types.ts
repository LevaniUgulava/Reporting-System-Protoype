import type { ModuleKey, SelectedModuleView } from '@/pages/Builder/types'

export interface ElementPickerProps {
  module: SelectedModuleView
  onToggle: (moduleKey: ModuleKey, elementKey: string) => void
}
