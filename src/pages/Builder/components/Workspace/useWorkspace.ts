import { ELEMENT_TYPE_LABELS, MODULE_BY_KEY, MODULES } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'
import type { ModuleKey, ModulePickerItem, PreviewItemView, SelectedModuleView } from '@/pages/Builder/types'

/** Left column: choose modules, order them, choose each module's elements. */
export const useWorkspace = () => {
  const report = useReportBuilder()

  const positionOf = (key: ModuleKey) => report.modules.findIndex((module) => module.key === key) + 1

  /** Click a module in the list: pick it (and select it), or unpick it if already picked. */
  const toggleModule = (key: ModuleKey) => {
    if (report.isPicked(key)) {
      report.removeModule(key)
    } else {
      report.addModule(key)
      report.select(key)
    }
  }

  const pickerItems: ModulePickerItem[] = MODULES.map((module) => ({
    key: module.key,
    name: module.name,
    question: module.question,
    position: report.isPicked(module.key) ? positionOf(module.key) : null,
  }))

  const orderItems: PreviewItemView[] = report.modules.map((module, index) => ({
    key: module.key,
    name: MODULE_BY_KEY[module.key].name,
    position: index + 1,
    isSelected: module.key === report.selectedKey,
    isDragging: module.key === report.draggingKey,
  }))

  const selectedModule = report.modules.find((module) => module.key === report.selectedKey)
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
    picker: { items: pickerItems, toggle: toggleModule },
    order: {
      items: orderItems,
      select: report.select,
      remove: report.removeModule,
      startDrag: report.startDrag,
      dragOver: report.dragOver,
      endDrag: report.endDrag,
    },
    elementPicker: selectedView ? { module: selectedView, toggle: report.toggleElement } : null,
    canStartEditing: report.modules.length > 0,
    startEditing: report.startEditing,
  }
}
