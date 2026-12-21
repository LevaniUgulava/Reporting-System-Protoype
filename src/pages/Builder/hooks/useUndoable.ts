import { useState } from 'react'

interface History<T> {
  past: T[]
  present: T
  future: T[]
  /** Merge key of the last `set`; consecutive sets with the same key are one undo step. */
  lastMergeKey: string | null
}

/** State with undo/redo. `replace` changes the present without a history entry. */
export const useUndoable = <T>(initial: T) => {
  const [history, setHistory] = useState<History<T>>({ past: [], present: initial, future: [], lastMergeKey: null })

  /**
   * Records a change. Pass `mergeKey` for continuous edits (typing in one field):
   * repeated sets with the same key update one undo step instead of adding a step per keystroke.
   */
  const set = (next: T, mergeKey?: string) =>
    setHistory(({ past, present, lastMergeKey }) =>
      mergeKey && mergeKey === lastMergeKey
        ? { past, present: next, future: [], lastMergeKey }
        : { past: [...past, present], present: next, future: [], lastMergeKey: mergeKey ?? null },
    )

  const replace = (next: T) => setHistory((current) => ({ ...current, present: next, lastMergeKey: null }))

  /** Record `previous` as the step before the current present (used after a drag). */
  const commitFrom = (previous: T) =>
    setHistory(({ past, present }) => ({ past: [...past, previous], present, future: [], lastMergeKey: null }))

  const undo = () =>
    setHistory((current) =>
      current.past.length === 0
        ? current
        : {
            past: current.past.slice(0, -1),
            present: current.past[current.past.length - 1],
            future: [current.present, ...current.future],
            lastMergeKey: null,
          },
    )

  const redo = () =>
    setHistory((current) =>
      current.future.length === 0
        ? current
        : {
            past: [...current.past, current.present],
            present: current.future[0],
            future: current.future.slice(1),
            lastMergeKey: null,
          },
    )

  return {
    present: history.present,
    set,
    replace,
    commitFrom,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  }
}
