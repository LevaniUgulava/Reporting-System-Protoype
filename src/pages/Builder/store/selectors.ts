import { toSlug } from '@/pages/Builder/reportPeriod/utils'
import { NO_SNAPSHOTS } from '@/pages/Builder/store/const'
import type { ReportBuilderState } from '@/pages/Builder/store/types'

/**
 * Selectors for `useReportBuilderStore`. Each returns a stored value or a primitive,
 * so components re-render only when that value changes.
 */
export const selectActions = (state: ReportBuilderState) => state.actions
export const selectReport = (state: ReportBuilderState) => state.report
/** A report needs a name before its modules are chosen. */
export const selectHasTitle = (state: ReportBuilderState) => state.report.title.trim() !== ''
export const selectModules = (state: ReportBuilderState) => state.history.present
export const selectCanUndo = (state: ReportBuilderState) => state.history.past.length > 0
export const selectCanRedo = (state: ReportBuilderState) => state.history.future.length > 0
export const selectHasModules = (state: ReportBuilderState) => state.history.present.length > 0
export const selectDraggingModuleKey = (state: ReportBuilderState) =>
  state.drag?.kind === 'module' ? state.drag.key : null
export const selectDraggingElementKey = (state: ReportBuilderState) =>
  state.drag?.kind === 'element' ? state.drag.key : null
export const selectStep = (state: ReportBuilderState) => state.step
export const selectDevice = (state: ReportBuilderState) => state.device
export const selectIsClientView = (state: ReportBuilderState) => state.isClientView
export const selectWorkspaceMode = (state: ReportBuilderState) => state.workspaceMode

export const selectMessages = (state: ReportBuilderState) => state.messages

/** Edit controls show only in the edit step, and not while previewing as the client. The chat doesn't change this. */
export const selectIsEdit = (state: ReportBuilderState) => state.step === 'edit' && !state.isClientView

/** Edit step with the chat panel shown next to the preview. */
export const selectIsChatPanelShown = (state: ReportBuilderState) => state.step === 'edit' && state.isChatOpen

/** The chosen module, or the first module when none is chosen or it was removed. */
export const selectSelectedModuleKey = (state: ReportBuilderState) => {
  const modules = state.history.present
  return state.selectedModuleKey && modules.some((module) => module.key === state.selectedModuleKey)
    ? state.selectedModuleKey
    : (modules[0]?.key ?? null)
}

/** The selected module of the report (a stored object, so safe to select), or null. */
export const selectSelectedModule = (state: ReportBuilderState) => {
  const key = selectSelectedModuleKey(state)
  return state.history.present.find((module) => module.key === key) ?? null
}

/** 1-based position of the selected module in the report, or 0 when none. */
export const selectSelectedModulePosition = (state: ReportBuilderState) => {
  const key = selectSelectedModuleKey(state)
  return state.history.present.findIndex((module) => module.key === key) + 1
}

export const selectIsPublished = (state: ReportBuilderState) => state.report.status === 'published'

/** Last part of the live link. Before the first publish it comes from the name, with a number when another report already has it. */
export const selectReportSlug = ({ report, publishedReports }: ReportBuilderState) => {
  if (report.slug !== null) return report.slug
  const slug = toSlug(report.title)
  let freeSlug = slug
  for (let number = 2; freeSlug in publishedReports; number += 1) freeSlug = `${slug}-${number}`
  return freeSlug
}

/** The snapshots of the report being built, newest first. */
export const selectSnapshots = ({ report, publishedReports }: ReportBuilderState) =>
  (report.slug !== null && publishedReports[report.slug]?.snapshots) || NO_SNAPSHOTS

/** The report behind a live link (a stored object), or null when it isn't published. */
export const selectPublishedReport = (slug: string) => ({ publishedReports }: ReportBuilderState) => {
  const published = publishedReports[slug]
  return published?.report.status === 'published' ? published : null
}
