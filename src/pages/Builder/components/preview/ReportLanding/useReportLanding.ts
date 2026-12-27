import { useState } from 'react'
import type { ModuleLinkItem } from '@/pages/Builder/components/preview/ModuleLinks/types'
import type { Language } from '@/pages/Builder/components/preview/ReportHeader/types'
import type { ReportLandingProps } from '@/pages/Builder/components/preview/ReportLanding/types'
import { getFilterTexts } from '@/pages/Builder/components/FilterEditor/utils'
import { MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import { formatDay, formatPeriod, getComparisonRange } from '@/pages/Builder/reportPeriod/utils'
import { formatPosition } from '@/utils/formatPosition'

export const useReportLanding = ({ report, modules, getModulePath }: ReportLandingProps) => {
  const [language, setLanguage] = useState<Language>('en')

  const moduleLinks: ModuleLinkItem[] = modules.map((module, index) => ({
    key: module.key,
    number: formatPosition(index + 1),
    name: MODULE_TEMPLATE_BY_KEY[module.key].name,
    question: MODULE_TEMPLATE_BY_KEY[module.key].question,
    elementCount: module.visibleElementKeys.length,
    to: getModulePath(module.key),
  }))

  return {
    cover: {
      clientMark: report.clientMark,
      title: report.title.trim() || 'New report',
      comparison: `${formatPeriod(report.period)}, compared with ${formatPeriod(getComparisonRange(report))} · Data date ${formatDay(report.dataDate)}`,
      dataSource: report.dataSource,
      filterText: getFilterTexts(report.filters).join(' · '),
    },
    language,
    setLanguage,
    moduleLinks,
  }
}
