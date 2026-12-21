import { MODULE_BY_KEY } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'

/** Collapsed workspace in the edit step: what the template contains, and a way back. */
export const useWorkspaceSummary = () => {
  const { modules, backToTemplate } = useReportBuilder()

  return {
    count: modules.length,
    names: modules.map((module) => MODULE_BY_KEY[module.key].name).join(', '),
    backToTemplate,
  }
}
