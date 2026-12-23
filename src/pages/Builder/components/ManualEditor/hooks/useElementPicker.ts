import type { SelectedModuleView } from '@/pages/Builder/components/ElementPicker/types'
import { ELEMENT_TYPE_LABELS, MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import { selectActions, selectSelectedModule, selectSelectedModulePosition } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** 3. Element checklist: every element of the selected module, ticked if chosen. Null when no module is selected. */
export const useElementPicker = () => {
  const module = useReportBuilderStore(selectSelectedModule)
  const position = useReportBuilderStore(selectSelectedModulePosition)
  const { toggleElementVisibility } = useReportBuilderStore(selectActions)

  if (!module) return null

  const { name, elements } = MODULE_TEMPLATE_BY_KEY[module.key]

  const view: SelectedModuleView = {
    key: module.key,
    name,
    position,
    choices: elements.map((element) => ({
      key: element.key,
      title: element.title,
      typeLabel: ELEMENT_TYPE_LABELS[element.type],
      checked: module.visibleElementKeys.includes(element.key),
    })),
  }

  return { module: view, toggle: toggleElementVisibility }
}
