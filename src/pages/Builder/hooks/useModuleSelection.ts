import { useState } from 'react'
import type { ModuleKey, ReportModule } from '@/pages/Builder/types'

/** The module whose elements are being chosen. Falls back to the first module when unset or removed. */
export const useModuleSelection = (modules: ReportModule[]) => {
  const [chosenKey, setChosenKey] = useState<ModuleKey | null>(null)

  const selectedKey =
    chosenKey && modules.some((module) => module.key === chosenKey) ? chosenKey : (modules[0]?.key ?? null)

  return { selectedKey, select: setChosenKey }
}
