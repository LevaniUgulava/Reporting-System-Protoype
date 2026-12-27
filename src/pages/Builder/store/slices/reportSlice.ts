import * as history from '@/pages/Builder/store/history'
import type { GetState, ReportActions, SetState } from '@/pages/Builder/store/types'
import { getDefaultTitle } from '@/pages/Builder/reportPeriod/utils'
import { createModuleFromTemplate, getOrderText, moveItem } from '@/pages/Builder/store/utils'
import type { ReportModule } from '@/pages/Builder/types'

/** Report actions. Every change goes through `history`, so it can be undone. */
export const createReportActions = (set: SetState, get: GetState): ReportActions => {
  const modules = () => get().history.present

  /** Saves the next modules as a new undo step (or merges it into the last one with the same key). */
  const commit = (next: ReportModule[], mergeKey?: string) =>
    set((state) => ({ history: history.commit(state.history, next, mergeKey) }))

  const updateModule = (key: ReportModule['key'], change: (module: ReportModule) => ReportModule, mergeKey?: string) =>
    commit(
      modules().map((module) => (module.key === key ? change(module) : module)),
      mergeKey,
    )

  return {
    /** The name follows the period until the team types its own. */
    updateReport: (patch) =>
      set(({ report }) => {
        const hasDefaultTitle = report.title === getDefaultTitle(report.clientMark, report.period)
        const title = patch.period && hasDefaultTitle ? getDefaultTitle(report.clientMark, patch.period) : report.title
        return { report: { ...report, title, ...patch } }
      }),

    addModule: (key) => commit([...modules(), createModuleFromTemplate(key)]),

    removeModule: (key) => commit(modules().filter((module) => module.key !== key)),

    toggleModule: (key) => {
      const { actions } = get()
      if (modules().some((module) => module.key === key)) {
        actions.removeModule(key)
      } else {
        actions.addModule(key)
        actions.selectModule(key)
      }
    },

    toggleElementVisibility: (moduleKey, elementKey) =>
      updateModule(moduleKey, (module) => ({
        ...module,
        visibleElementKeys: module.visibleElementKeys.includes(elementKey)
          ? module.visibleElementKeys.filter((key) => key !== elementKey)
          : [...module.visibleElementKeys, elementKey],
      })),

    updateElement: (moduleKey, elementKey, element, field) =>
      updateModule(
        moduleKey,
        (module) => ({ ...module, elements: { ...module.elements, [elementKey]: element } }),
        field ? `${moduleKey}/${elementKey}/${field}` : undefined,
      ),

    /** Dragging changes the order live without history; `endDrag` records one undo step. */
    startModuleDrag: (key) => set({ drag: { kind: 'module', key, startModules: modules() } }),

    dragModuleOver: (targetKey) => {
      const { drag } = get()
      if (drag?.kind !== 'module' || drag.key === targetKey) return
      const next = moveItem(modules(), (module) => module.key, drag.key, targetKey)
      if (next) set((state) => ({ history: history.replace(state.history, next) }))
    },

    startElementDrag: (moduleKey, elementKey) =>
      set({ drag: { kind: 'element', moduleKey, key: elementKey, startModules: modules() } }),

    dragElementOver: (targetKey) => {
      const { drag } = get()
      if (drag?.kind !== 'element' || drag.key === targetKey) return
      const next = modules().map((module) => {
        if (module.key !== drag.moduleKey) return module
        const visibleElementKeys = moveItem(module.visibleElementKeys, (key) => key, drag.key, targetKey)
        return visibleElementKeys ? { ...module, visibleElementKeys } : module
      })
      set((state) => ({ history: history.replace(state.history, next) }))
    },

    endDrag: () => {
      const { drag } = get()
      if (!drag) return
      const isMoved = getOrderText(drag.startModules, drag) !== getOrderText(modules(), drag)
      set((state) => ({
        drag: null,
        history: isMoved ? history.commitFrom(state.history, drag.startModules) : state.history,
      }))
    },

    undo: () => set((state) => ({ history: history.undo(state.history) })),
    redo: () => set((state) => ({ history: history.redo(state.history) })),

    selectModule: (key) => set({ selectedModuleKey: key }),
  }
}
