import { ELEMENT_TYPE_LABELS, MODULE_BY_KEY, MODULES } from '@/pages/Builder/const'
import { selectActions, selectDraggingKey, selectModules, selectSelectedKey } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { SelectedModuleView } from '@/pages/Builder/components/ElementPicker/types'
import type { ModuleOrderItemView } from '@/pages/Builder/components/ModuleOrder/types'
import type { ModulePickerItem } from '@/pages/Builder/components/ModulePicker/types'
import type { ModuleKey } from '@/pages/Builder/types'

/** Left column: choose modules, order them, choose each module's elements. */
export const useWorkspace = () => {
  const modules = useReportBuilderStore(selectModules)
  const selectedKey = useReportBuilderStore(selectSelectedKey)
  const draggingKey = useReportBuilderStore(selectDraggingKey)
  const actions = useReportBuilderStore(selectActions)

  const positionOf = (key: ModuleKey) => modules.findIndex((module) => module.key === key) + 1
  const isPicked = (key: ModuleKey) => modules.some((module) => module.key === key)

  const pickerItems: ModulePickerItem[] = MODULES.map((module) => ({
    key: module.key,
    name: module.name,
    question: module.question,
    position: isPicked(module.key) ? positionOf(module.key) : null,
  }))

  const orderItems: ModuleOrderItemView[] = modules.map((module, index) => ({
    key: module.key,
    name: MODULE_BY_KEY[module.key].name,
    position: index + 1,
    isSelected: module.key === selectedKey,
    isDragging: module.key === draggingKey,
  }))

  const selectedModule = modules.find((module) => module.key === selectedKey)
  const selectedView: SelectedModuleView | null = selectedModule
    ? {
        key: selectedModule.key,
        name: MODULE_BY_KEY[selectedModule.key].name,
        position: positionOf(selectedModule.key),
        choices: MODULE_BY_KEY[selectedModule.key].elements.map((element) => ({
          key: element.key,
          title: element.title,
          typeLabel: ELEMENT_TYPE_LABELS[element.type],
          checked: selectedModule.elementKeys.includes(element.key),
        })),
      }
    : null

  return {
    picker: { items: pickerItems, toggle: actions.toggleModule },
    order: {
      items: orderItems,
      select: actions.select,
      remove: actions.removeModule,
      startDrag: actions.startDrag,
      dragOver: actions.dragOver,
      endDrag: actions.endDrag,
    },
    elementPicker: selectedView ? { module: selectedView, toggle: actions.toggleElement } : null,
  }
}
