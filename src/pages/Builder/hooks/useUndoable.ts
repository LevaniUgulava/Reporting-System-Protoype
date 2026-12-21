import { useState } from 'react'

interface History<T> {
  past: T[]
  present: T
  future: T[]
}

/** State with undo/redo. `replace` changes the present without a history entry. */
export const useUndoable = <T>(initial: T) => {
  const [history, setHistory] = useState<History<T>>({ past: [], present: initial, future: [] })

  const set = (next: T) =>
    setHistory(({ past, present }) => ({ past: [...past, present], present: next, future: [] }))

  const replace = (next: T) => setHistory((current) => ({ ...current, present: next }))

  /** Record `previous` as the step before the current present (used after a drag). */
  const commitFrom = (previous: T) =>
    setHistory(({ past, present }) => ({ past: [...past, previous], present, future: [] }))

  const undo = () =>
    setHistory(({ past, present, future }) =>
      past.length === 0
        ? { past, present, future }
        : { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] },
    )

  const redo = () =>
    setHistory(({ past, present, future }) =>
      future.length === 0
        ? { past, present, future }
        : { past: [...past, present], present: future[0], future: future.slice(1) },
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
