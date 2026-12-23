import type { SortableListItemView } from '@/pages/Builder/components/SortableList/types'
import { ELEMENT_TEMPLATE_BY_KEY, ELEMENT_TYPE_LABELS, MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import {
  selectActions,
  selectDraggingElementKey,
  selectSelectedModule,
  selectSelectedModulePosition,
} from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** 4. Element order: the chosen elements of the selected module, draggable and removable. Null when no module is selected. */
export const useElementOrder = () => {
  const module = useReportBuilderStore(selectSelectedModule)
  const position = useReportBuilderStore(selectSelectedModulePosition)
  const draggingKey = useReportBuilderStore(selectDraggingElementKey)
  const { toggleElementVisibility, startElementDrag, dragElementOver, endDrag } = useReportBuilderStore(selectActions)

  if (!module) return null

  const items: SortableListItemView<string>[] = module.visibleElementKeys.map((elementKey, index) => ({
    key: elementKey,
    label: module.elements[elementKey].title,
    meta: ELEMENT_TYPE_LABELS[ELEMENT_TEMPLATE_BY_KEY[elementKey].type],
    position: index + 1,
    isDragging: elementKey === draggingKey,
  }))

  return {
    title: `4. Element order of ${position}. ${MODULE_TEMPLATE_BY_KEY[module.key].name}`,
    items,
    /** × leaves the element out, the same as unticking it in the checklist. */
    remove: (elementKey: string) => toggleElementVisibility(module.key, elementKey),
    startDrag: (elementKey: string) => startElementDrag(module.key, elementKey),
    dragOver: dragElementOver,
    endDrag,
  }
}
