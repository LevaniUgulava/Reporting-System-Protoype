import { MODULE_BY_KEY } from '@/pages/Builder/const'
import { DEFAULT_ELEMENT_ITEMS } from '@/pages/Builder/store/const'
import type { ListDrag } from '@/pages/Builder/store/types'
import type { ModuleKey, ReportModule } from '@/pages/Builder/types'

/** A picked module copies its template: every element selected, with its default title, purpose and items. */
export const createReportModule = (key: ModuleKey): ReportModule => {
  const { elements } = MODULE_BY_KEY[key]
  return {
    key,
    elementKeys: elements.map((element) => element.key),
    content: Object.fromEntries(
      elements.map((element) => [
        element.key,
        { title: element.title, purpose: element.purpose, items: DEFAULT_ELEMENT_ITEMS[element.key] ?? [] },
      ]),
    ),
  }
}

/** Moves the item with `fromKey` to the place of `toKey`. Returns null when either is missing. */
export const moveItem = <T>(items: T[], getKey: (item: T) => string, fromKey: string, toKey: string) => {
  const from = items.findIndex((item) => getKey(item) === fromKey)
  const to = items.findIndex((item) => getKey(item) === toKey)
  if (from < 0 || to < 0) return null
  const next = [...items]
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}

/** The order a drag changes, as text: module order, or the element order of the dragged module. */
export const dragOrder = (modules: ReportModule[], drag: ListDrag) =>
  drag.kind === 'module'
    ? modules.map((module) => module.key).join()
    : (modules.find((module) => module.key === drag.moduleKey)?.elementKeys.join() ?? '')
