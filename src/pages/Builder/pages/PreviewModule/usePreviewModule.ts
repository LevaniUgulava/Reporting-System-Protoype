import { useParams } from 'react-router-dom'
import { getBuilderModulePath, ROUTES } from '@/const/routes'
import { MODULE_BY_KEY, REPORT } from '@/pages/Builder/const'
import type { ModuleNavLink, ModulePreviewView } from '@/pages/Builder/pages/PreviewModule/types'
import { selectActions, selectIsEdit, selectModules } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { ReportModule } from '@/pages/Builder/types'
import { formatPosition } from '@/utils/formatPosition'

const toNavLink = (module: ReportModule | undefined, index: number): ModuleNavLink | null =>
  module
    ? { label: `${formatPosition(index + 1)} ${MODULE_BY_KEY[module.key].name}`, to: getBuilderModulePath(module.key) }
    : null

/** One module of the report inside the preview, with links to the previous and next module. */
export const usePreviewModule = () => {
  const { moduleKey } = useParams()
  const modules = useReportBuilderStore(selectModules)
  const isEdit = useReportBuilderStore(selectIsEdit)
  const { updateElement } = useReportBuilderStore(selectActions)

  const index = modules.findIndex((module) => module.key === moduleKey)
  const reportModule = modules[index]
  const template = reportModule ? MODULE_BY_KEY[reportModule.key] : null

  const module: ModulePreviewView | null =
    reportModule && template
      ? {
          key: reportModule.key,
          number: formatPosition(index + 1),
          name: template.name,
          question: template.question,
          elements: template.elements
            .filter((element) => reportModule.elementKeys.includes(element.key))
            .map((element) => ({
              element,
              content: reportModule.content[element.key],
              onChange: (content, field) => updateElement(reportModule.key, element.key, content, field),
            })),
        }
      : null

  return {
    module,
    isEdit,
    reportTitle: REPORT.title,
    clientMark: REPORT.clientMark,
    backTo: ROUTES.builder,
    previous: index > 0 ? toNavLink(modules[index - 1], index - 1) : null,
    next: index >= 0 ? toNavLink(modules[index + 1], index + 1) : null,
  }
}
