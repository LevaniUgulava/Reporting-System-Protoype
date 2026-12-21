import { useState } from 'react'
import { DEFAULT_ELEMENT_ITEMS, MODULE_BY_KEY } from '@/pages/Builder/const'
import type { ElementContent, ModuleKey, ReportModule } from '@/pages/Builder/types'
import { useUndoable } from '@/pages/Builder/hooks/useUndoable'

/** Modules picked into the report: pick/unpick, remove, reorder by drag, element toggles, undo/redo. */
export const useReportModules = () => {
  const history = useUndoable<ReportModule[]>([])
  const modules = history.present
  const [drag, setDrag] = useState<{ key: ModuleKey; startModules: ReportModule[] } | null>(null)

  const isPicked = (key: ModuleKey) => modules.some((module) => module.key === key)

  /** New modules copy their template: every element selected, with its default title, purpose and items. */
  const addModule = (key: ModuleKey) => {
    const { elements } = MODULE_BY_KEY[key]
    history.set([
      ...modules,
      {
        key,
        elementKeys: elements.map((element) => element.key),
        content: Object.fromEntries(
          elements.map((element) => [
            element.key,
            { title: element.title, purpose: element.purpose, items: DEFAULT_ELEMENT_ITEMS[element.key] ?? [] },
          ]),
        ),
      },
    ])
  }

  /** Saves edited element content. `field` merges continuous typing into one undo step. */
  const updateElement = (moduleKey: ModuleKey, elementKey: string, content: ElementContent, field?: string) =>
    history.set(
      modules.map((module) =>
        module.key === moduleKey ? { ...module, content: { ...module.content, [elementKey]: content } } : module,
      ),
      field ? `${moduleKey}/${elementKey}/${field}` : undefined,
    )

  const removeModule = (key: ModuleKey) => history.set(modules.filter((module) => module.key !== key))

  const toggleElement = (moduleKey: ModuleKey, elementKey: string) =>
    history.set(
      modules.map((module) =>
        module.key !== moduleKey
          ? module
          : {
              ...module,
              elementKeys: module.elementKeys.includes(elementKey)
                ? module.elementKeys.filter((key) => key !== elementKey)
                : [...module.elementKeys, elementKey],
            },
      ),
    )

  const startDrag = (key: ModuleKey) => setDrag({ key, startModules: modules })

  const dragOver = (targetKey: ModuleKey) => {
    if (!drag || drag.key === targetKey) return
    const from = modules.findIndex((module) => module.key === drag.key)
    const to = modules.findIndex((module) => module.key === targetKey)
    if (from < 0 || to < 0) return
    const next = [...modules]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    history.replace(next)
  }

  const endDrag = () => {
    if (!drag) return
    const before = drag.startModules.findIndex((module) => module.key === drag.key)
    const after = modules.findIndex((module) => module.key === drag.key)
    if (before !== after) history.commitFrom(drag.startModules)
    setDrag(null)
  }

  return {
    modules,
    draggingKey: drag?.key ?? null,
    isPicked,
    addModule,
    removeModule,
    toggleElement,
    updateElement,
    startDrag,
    dragOver,
    endDrag,
    undo: history.undo,
    redo: history.redo,
    canUndo: history.canUndo,
    canRedo: history.canRedo,
  }
}
