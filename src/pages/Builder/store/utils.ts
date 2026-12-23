import { MODULE_TEMPLATE_BY_KEY } from '@/pages/Builder/const'
import { METRICS } from '@/pages/Builder/metricDictionary/const'
import type { ListDrag } from '@/pages/Builder/store/types'
import type {
  ElementDetail,
  ElementTemplate,
  MetricKey,
  ModuleKey,
  ReportElement,
  ReportModule,
} from '@/pages/Builder/types'

/** A detail showing one metric, named after the metric. */
export const createDetail = (metricKey: MetricKey): ElementDetail => ({
  id: crypto.randomUUID(),
  metricKey,
  metricVersion: null,
  labelEn: METRICS[metricKey].nameEn,
  labelKa: METRICS[metricKey].nameKa,
})

/** Copies an element template into an editable report element. */
const createElementFromTemplate = ({ title, purpose, metrics = [], groupBy, hiddenRows = [], notes = [] }: ElementTemplate): ReportElement => ({
  title,
  purpose,
  details: metrics.map(createDetail),
  groupBy: groupBy ?? null,
  hiddenRows,
  notes: notes.map((note) => ({ id: crypto.randomUUID(), ...note })),
  platforms: [],
  isPlatformsVisible: true,
})

/** Copies a module template into the report, with every element visible. */
export const createModuleFromTemplate = (key: ModuleKey): ReportModule => {
  const { elements } = MODULE_TEMPLATE_BY_KEY[key]
  return {
    key,
    visibleElementKeys: elements.map((template) => template.key),
    elements: Object.fromEntries(elements.map((template) => [template.key, createElementFromTemplate(template)])),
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
export const getOrderText = (modules: ReportModule[], drag: ListDrag) =>
  drag.kind === 'module'
    ? modules.map((module) => module.key).join()
    : (modules.find((module) => module.key === drag.moduleKey)?.visibleElementKeys.join() ?? '')
