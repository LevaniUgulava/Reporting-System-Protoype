import type { ReportBuilderState } from '@/pages/Builder/store/types'

/**
 * Selectors for `useReportBuilderStore`. Each returns a stored value or a primitive,
 * so components re-render only when that value changes.
 */
export const selectActions = (state: ReportBuilderState) => state.actions
export const selectModules = (state: ReportBuilderState) => state.history.present
export const selectCanUndo = (state: ReportBuilderState) => state.history.past.length > 0
export const selectCanRedo = (state: ReportBuilderState) => state.history.future.length > 0
export const selectHasModules = (state: ReportBuilderState) => state.history.present.length > 0
export const selectDraggingKey = (state: ReportBuilderState) => state.drag?.key ?? null
export const selectStep = (state: ReportBuilderState) => state.step
export const selectDevice = (state: ReportBuilderState) => state.device
export const selectIsClientView = (state: ReportBuilderState) => state.isClientView

/** Edit controls show only in the edit step, and not while previewing as the client. */
export const selectIsEdit = (state: ReportBuilderState) => state.step === 'edit' && !state.isClientView

/** The chosen module, or the first module when none is chosen or it was removed. */
export const selectSelectedKey = (state: ReportBuilderState) => {
  const modules = state.history.present
  return state.chosenKey && modules.some((module) => module.key === state.chosenKey)
    ? state.chosenKey
    : (modules[0]?.key ?? null)
}
