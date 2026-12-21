import { BUILDER_STEPS } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'
import type { BuilderStep } from '@/pages/Builder/types'

export const useStepIndicator = () => {
  const { step, modules, startEditing, backToTemplate } = useReportBuilder()

  const goTo = (target: BuilderStep) => (target === 'edit' ? startEditing() : backToTemplate())

  return {
    steps: BUILDER_STEPS.map((item) => ({
      ...item,
      isCurrent: item.id === step,
      /** Editing needs at least one module. */
      isDisabled: item.id === 'edit' && modules.length === 0,
    })),
    goTo,
  }
}
