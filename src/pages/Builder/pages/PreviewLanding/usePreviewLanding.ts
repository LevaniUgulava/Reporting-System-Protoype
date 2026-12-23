import { useState } from 'react'
import { getBuilderModulePath } from '@/const/routes'
import type { ModuleLinkItem } from '@/pages/Builder/components/preview/ModuleLinks/types'
import type { Language } from '@/pages/Builder/components/preview/ReportHeader/types'
import { MODULE_TEMPLATE_BY_KEY, REPORT } from '@/pages/Builder/const'
import { selectIsEdit, selectModules } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import { formatPosition } from '@/utils/formatPosition'

export const usePreviewLanding = () => {
  const modules = useReportBuilderStore(selectModules)
  const isEdit = useReportBuilderStore(selectIsEdit)
  const [language, setLanguage] = useState<Language>('en')

  const moduleLinks: ModuleLinkItem[] = modules.map((module, index) => ({
    key: module.key,
    number: formatPosition(index + 1),
    name: MODULE_TEMPLATE_BY_KEY[module.key].name,
    question: MODULE_TEMPLATE_BY_KEY[module.key].question,
    elementCount: module.visibleElementKeys.length,
    to: getBuilderModulePath(module.key),
  }))

  return {
    cover: {
      clientMark: REPORT.clientMark,
      title: REPORT.title,
      comparison: `Compared with ${REPORT.comparedWith} · Data date ${REPORT.dataDate}`,
      dataSource: REPORT.dataSource,
    },
    language,
    setLanguage,
    moduleLinks,
    isEdit,
  }
}
