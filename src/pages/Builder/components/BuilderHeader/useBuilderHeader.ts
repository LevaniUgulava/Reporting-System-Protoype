import { BUILDER_STEPS } from '@/pages/Builder/components/StepIndicator/const'
import { formatDay, formatPeriod, getComparisonRange } from '@/pages/Builder/reportPeriod/utils'
import {
  selectActions,
  selectCanRedo,
  selectCanUndo,
  selectHasModules,
  selectHasTitle,
  selectIsPublished,
  selectReport,
  selectStep,
} from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useBuilderHeader = () => {
  const canUndo = useReportBuilderStore(selectCanUndo)
  const canRedo = useReportBuilderStore(selectCanRedo)
  const step = useReportBuilderStore(selectStep)
  /** The steps after the template step need at least one module. */
  const hasModules = useReportBuilderStore(selectHasModules)
  const hasTitle = useReportBuilderStore(selectHasTitle)
  const report = useReportBuilderStore(selectReport)
  const isPublished = useReportBuilderStore(selectIsPublished)
  const { undo, redo, goToStep } = useReportBuilderStore(selectActions)

  const stepIndex = BUILDER_STEPS.findIndex((item) => item.id === step)
  const nextStep = BUILDER_STEPS.at(stepIndex + 1) ?? null
  const previousStep = stepIndex > 0 ? BUILDER_STEPS[stepIndex - 1] : null

  /** Why the next step can't be opened yet. */
  const blockedReason = !hasTitle ? 'Name the report first' : step !== 'setup' && !hasModules ? 'Choose at least one module first' : undefined

  return {
    title: hasTitle ? `${report.title} report` : 'New report',
    info: [
      formatPeriod(report.period),
      `Compared with ${formatPeriod(getComparisonRange(report))}`,
      report.language,
      `Data date ${formatDay(report.dataDate)}`,
      report.dataSource,
    ],
    undo,
    redo,
    canUndo,
    canRedo,
    /** Undo covers the modules, which can be changed only in these steps. */
    hasUndo: step === 'template' || step === 'edit',
    blockedReason,
    goNext: nextStep ? () => goToStep(nextStep.id) : null,
    goBack: previousStep && (() => goToStep(previousStep.id)),
    isPublished,
    /** The share step has the status in its own bar. */
    hasStatus: step !== 'share',
  }
}
