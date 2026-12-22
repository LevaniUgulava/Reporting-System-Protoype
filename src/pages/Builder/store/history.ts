import type { ReportHistory } from '@/pages/Builder/store/types'
import type { ReportModule } from '@/pages/Builder/types'

/**
 * Pure history transitions used by the store. Each returns a new history.
 * `commit` with a `mergeKey` equal to the last one updates the current step instead of adding one.
 */
export const commit = (history: ReportHistory, next: ReportModule[], mergeKey?: string): ReportHistory =>
  mergeKey && mergeKey === history.lastMergeKey
    ? { ...history, present: next, future: [] }
    : { past: [...history.past, history.present], present: next, future: [], lastMergeKey: mergeKey ?? null }

/** Changes the present without a history step (live drag preview). */
export const replace = (history: ReportHistory, next: ReportModule[]): ReportHistory => ({
  ...history,
  present: next,
  lastMergeKey: null,
})

/** Records `previous` as the step before the present (after a drag ends). */
export const commitFrom = (history: ReportHistory, previous: ReportModule[]): ReportHistory => ({
  past: [...history.past, previous],
  present: history.present,
  future: [],
  lastMergeKey: null,
})

export const undo = (history: ReportHistory): ReportHistory =>
  history.past.length === 0
    ? history
    : {
        past: history.past.slice(0, -1),
        present: history.past[history.past.length - 1],
        future: [history.present, ...history.future],
        lastMergeKey: null,
      }

export const redo = (history: ReportHistory): ReportHistory =>
  history.future.length === 0
    ? history
    : {
        past: [...history.past, history.present],
        present: history.future[0],
        future: history.future.slice(1),
        lastMergeKey: null,
      }
