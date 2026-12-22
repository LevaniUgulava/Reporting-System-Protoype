import { BUILDER_STEPS } from '@/pages/Builder/components/StepIndicator/const'
import { selectActions, selectHasModules, selectStep } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import type { BuilderStep } from '@/pages/Builder/types'

export const useStepIndicator = () => {
  const step = useReportBuilderStore(selectStep)
  const hasModules = useReportBuilderStore(selectHasModules)
  const { startEditing, backToTemplate } = useReportBuilderStore(selectActions)

  const goTo = (target: BuilderStep) => (target === 'edit' ? startEditing() : backToTemplate())

  return {
    steps: BUILDER_STEPS.map((item) => ({
      ...item,
      isCurrent: item.id === step,
      /** Editing needs at least one module. */
      isDisabled: item.id === 'edit' && !hasModules,
    })),
    goTo,
  }
}
