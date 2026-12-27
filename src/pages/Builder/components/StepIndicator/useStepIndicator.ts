import { BUILDER_STEPS } from '@/pages/Builder/components/StepIndicator/const'
import { selectActions, selectHasModules, selectHasTitle, selectStep } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useStepIndicator = () => {
  const step = useReportBuilderStore(selectStep)
  const hasModules = useReportBuilderStore(selectHasModules)
  const hasTitle = useReportBuilderStore(selectHasTitle)
  const { goToStep } = useReportBuilderStore(selectActions)

  return {
    steps: BUILDER_STEPS.map((item) => ({
      ...item,
      isCurrent: item.id === step,
      /** Choosing modules needs a name, and the steps after it need at least one module. */
      isDisabled: item.id !== 'setup' && (!hasTitle || (item.id !== 'template' && !hasModules)),
    })),
    goTo: goToStep,
  }
}
