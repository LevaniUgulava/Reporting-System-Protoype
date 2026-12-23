import type { SortableListItemView } from '@/pages/Builder/components/SortableList/types'
import { MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import { selectActions, selectDraggingModuleKey, selectModules, selectSelectedModuleKey } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { ModuleKey } from '@/pages/Builder/types'

/** 2. Report order: the picked modules, selectable, draggable and removable. */
export const useModuleOrder = () => {
  const modules = useReportBuilderStore(selectModules)
  const selectedKey = useReportBuilderStore(selectSelectedModuleKey)
  const draggingKey = useReportBuilderStore(selectDraggingModuleKey)
  const { selectModule, removeModule, startModuleDrag, dragModuleOver, endDrag } = useReportBuilderStore(selectActions)

  const items: SortableListItemView<ModuleKey>[] = modules.map((module, index) => ({
    key: module.key,
    label: MODULE_TEMPLATE_BY_KEY[module.key].name,
    position: index + 1,
    isSelected: module.key === selectedKey,
    isDragging: module.key === draggingKey,
  }))

  return {
    items,
    select: selectModule,
    remove: removeModule,
    startDrag: startModuleDrag,
    dragOver: dragModuleOver,
    endDrag,
  }
}
