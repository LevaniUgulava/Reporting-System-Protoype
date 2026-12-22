import { MODULE_BY_KEY } from '@/pages/Builder/const'
import { DEFAULT_ELEMENT_ITEMS } from '@/pages/Builder/store/const'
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
export const moveModule = (modules: ReportModule[], fromKey: ModuleKey, toKey: ModuleKey) => {
  const from = modules.findIndex((module) => module.key === fromKey)
  const to = modules.findIndex((module) => module.key === toKey)
  if (from < 0 || to < 0) return null
  const next = [...modules]
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}
