import type { ModulePickerItem } from '@/pages/Builder/components/ModulePicker/types'
import { MODULE_TEMPLATES } from '@/pages/Builder/const'
import { selectActions, selectModules } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** 1. Module picker: every module template, with its number in the report if picked. */
export const useModulePicker = () => {
  const modules = useReportBuilderStore(selectModules)
  const { toggleModule } = useReportBuilderStore(selectActions)

  const pickedKeys = modules.map((module) => module.key)

  const items: ModulePickerItem[] = MODULE_TEMPLATES.map((module) => {
    const index = pickedKeys.indexOf(module.key)
    return {
      key: module.key,
      name: module.name,
      question: module.question,
      position: index >= 0 ? index + 1 : null,
    }
  })

  return { items, toggle: toggleModule }
}
