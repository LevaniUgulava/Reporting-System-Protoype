import { useParams } from 'react-router-dom'
import { getBuilderModulePath, ROUTES } from '@/const/routes'
import { REPORT_COVER, MODULE_BY_KEY } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'
import type { ModuleNavLink, ModulePreviewView, ReportModule } from '@/pages/Builder/types'

const toNavLink = (module: ReportModule | undefined, index: number): ModuleNavLink | null =>
  module ? { name: MODULE_BY_KEY[module.key].name, position: index + 1, to: getBuilderModulePath(module.key) } : null

/** One module of the report inside the preview, with links to the previous and next module. */
export const usePreviewModule = () => {
  const { moduleKey } = useParams()
  const { modules, isEdit, updateElement } = useReportBuilder()

  const index = modules.findIndex((module) => module.key === moduleKey)
  const reportModule = modules[index]

  const module: ModulePreviewView | null = reportModule
    ? {
        key: reportModule.key,
        name: MODULE_BY_KEY[reportModule.key].name,
        question: MODULE_BY_KEY[reportModule.key].question,
        position: index + 1,
        elements: MODULE_BY_KEY[reportModule.key].elements
          .filter((element) => reportModule.elementKeys.includes(element.key))
          .map((element) => ({ element, content: reportModule.content[element.key] })),
      }
    : null

  return {
    module,
    isEdit,
    updateElement,
    reportTitle: REPORT_COVER.title,
    clientMark: REPORT_COVER.clientMark,
    backTo: ROUTES.builder,
    previous: index > 0 ? toNavLink(modules[index - 1], index - 1) : null,
    next: index >= 0 ? toNavLink(modules[index + 1], index + 1) : null,
  }
}
