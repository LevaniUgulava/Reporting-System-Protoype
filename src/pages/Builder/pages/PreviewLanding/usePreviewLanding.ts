import { useState } from 'react'
import { getBuilderModulePath } from '@/const/routes'
import { MODULE_BY_KEY, REPORT_COVER } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'
import type { LandingItem, Language } from '@/pages/Builder/types'

export const usePreviewLanding = () => {
  const { modules, isEdit } = useReportBuilder()
  const [language, setLanguage] = useState<Language>('en')

  const moduleLinks: LandingItem[] = modules.map((module, index) => ({
    key: module.key,
    name: MODULE_BY_KEY[module.key].name,
    question: MODULE_BY_KEY[module.key].question,
    position: index + 1,
    elementCount: module.elementKeys.length,
    to: getBuilderModulePath(module.key),
  }))

  return { cover: REPORT_COVER, language, setLanguage, moduleLinks, isEdit }
}
