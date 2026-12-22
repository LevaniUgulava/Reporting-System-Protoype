import type { ModuleKey } from '@/pages/Builder/types'

export interface ElementChoice {
  key: string
  title: string
  typeLabel: string
  checked: boolean
}

/** The module selected in the order list, with a checkbox per element. */
export interface SelectedModuleView {
  key: ModuleKey
  name: string
  position: number
  choices: ElementChoice[]
}

export interface ElementPickerProps {
  module: SelectedModuleView
  onToggle: (moduleKey: ModuleKey, elementKey: string) => void
}
