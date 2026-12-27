import { MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import type { ModuleNavLink, ModulePreviewView, ReportModulePageProps } from '@/pages/Builder/components/preview/ReportModulePage/types'
import { formatComparison } from '@/pages/Builder/reportPeriod/utils'
import { formatPosition } from '@/utils/formatPosition'

/** One module of the report, with links to the previous and next module. */
export const useReportModulePage = ({ report, modules, data, moduleKey, getModulePath, onElementChange }: ReportModulePageProps) => {
  const index = modules.findIndex((module) => module.key === moduleKey)
  const reportModule = modules[index]
  const template = reportModule ? MODULE_TEMPLATE_BY_KEY[reportModule.key] : null

  const module: ModulePreviewView | null =
    reportModule && template
      ? {
          key: reportModule.key,
          number: formatPosition(index + 1),
          name: template.name,
          question: template.question,
          /** Visible elements in the order set in the workspace (`visibleElementKeys`). */
          elements: reportModule.visibleElementKeys.map((elementKey) => ({
            key: elementKey,
            element: reportModule.elements[elementKey],
            data: data?.[elementKey],
            onChange: onElementChange && ((element, field) => onElementChange(reportModule.key, elementKey, element, field)),
          })),
        }
      : null

  const toNavLink = (position: number): ModuleNavLink | null => {
    const target = modules[position]
    return target
      ? { label: `${formatPosition(position + 1)} ${MODULE_TEMPLATE_BY_KEY[target.key].name}`, to: getModulePath(target.key) }
      : null
  }

  return {
    module,
    reportTitle: report.title,
    comparedWith: formatComparison(report),
    clientMark: report.clientMark,
    previous: index > 0 ? toNavLink(index - 1) : null,
    next: index >= 0 ? toNavLink(index + 1) : null,
  }
}
