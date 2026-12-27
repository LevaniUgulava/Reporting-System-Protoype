import { ELEMENT_TEMPLATE_BY_KEY, NEW_REPORT } from '@/pages/Builder/const'
import type { PreviewState, PublishState } from '@/pages/Builder/store/types'
import type { ElementData, GroupSample } from '@/pages/Builder/sampleData/types'
import type { GroupBy, PublishedReport, Report, ReportElement, ReportModule } from '@/pages/Builder/types'

type PersistedState = PreviewState & PublishState

/** Before version 2 an element had no type: it was found in the template. */
const addElementTypes = (module: ReportModule): ReportModule => ({
  ...module,
  elements: Object.fromEntries(
    Object.entries(module.elements).map(([key, element]) => [key, { ...element, type: ELEMENT_TEMPLATE_BY_KEY[key].type }]),
  ),
})

/** Before version 5 the two sides of a heat map were one combined split. */
const HEAT_MAP_SIDES: Record<string, { groupBy: GroupBy; splitBy: GroupBy }> = {
  segment: { groupBy: 'age', splitBy: 'gender' },
  weekday_hour: { groupBy: 'hour', splitBy: 'weekday' },
}

const addElementSplit = (element: ReportElement): ReportElement => {
  const next: ReportElement = { ...element, splitBy: null, filters: [] }
  if (element.type === 'heat_map' && element.groupBy) return { ...next, ...HEAT_MAP_SIDES[element.groupBy] }
  /** `weekday_hour` no longer exists. */
  return (element.groupBy as string) === 'weekday_hour' ? { ...next, groupBy: 'weekday', hiddenRows: [] } : next
}

const addModuleSplits = (module: ReportModule): ReportModule => ({
  ...module,
  elements: Object.fromEntries(Object.entries(module.elements).map(([key, element]) => [key, addElementSplit(element)])),
})

/** Saved cells were named "Women 25–34" or "Mon 18–20": the column, then the row. */
const splitHeatMapData = (data: ElementData): ElementData => {
  const rows = new Map<string, GroupSample>()
  const columns = new Set<string>()
  for (const { label, values } of data.groups) {
    const [column, ...rest] = label.split(' ')
    const row = rest.join(' ')
    columns.add(column)
    rows.set(row, { label: row, values: {}, parts: [...(rows.get(row)?.parts ?? []), { label: column, values }] })
  }
  return { ...data, groups: [...rows.values()], allGroupLabels: [...rows.keys()], splitLabels: [...columns] }
}

const addReportFilters = (report: Report): Report => ({ ...report, filters: [] })

const addFiltersAndSplits = (published: PublishedReport): PublishedReport => ({
  ...published,
  report: addReportFilters(published.report),
  modules: published.modules.map(addModuleSplits),
  snapshots: published.snapshots.map((snapshot) => {
    const elements = Object.assign({}, ...snapshot.modules.map((module) => module.elements)) as Record<string, ReportElement>
    return {
      ...snapshot,
      report: addReportFilters(snapshot.report),
      modules: snapshot.modules.map(addModuleSplits),
      data: Object.fromEntries(
        Object.entries(snapshot.data).map(([key, data]) => [key, elements[key]?.type === 'heat_map' ? splitHeatMapData(data) : data]),
      ),
    }
  }),
})

/**
 * Updates reports published by an older version of the app:
 * - version 0 had no period and comparison (they were all October against September)
 * - version 1 had no element types
 * - version 2 had no snapshots
 * - version 3 had no status (every saved report was published)
 * - version 4 had no filters and no second split
 */
export const migratePersistedState = (saved: unknown, version: number): PersistedState => {
  const state = saved as PersistedState
  if (version >= 5) return state

  const addStatus = (slug: string, published: PublishedReport): PublishedReport => ({
    publishedAt: published.publishedAt,
    snapshots: (published.snapshots ?? []).map((snapshot) => ({ ...snapshot, report: { ...snapshot.report, status: 'published' } })),
    report: { ...(version === 0 ? { ...NEW_REPORT, slug } : published.report), status: 'published' },
    modules: version < 2 ? published.modules.map(addElementTypes) : published.modules,
  })

  return {
    ...state,
    publishedReports: Object.fromEntries(
      Object.entries(state.publishedReports ?? {}).map(([slug, published]) => [slug, addFiltersAndSplits(version < 4 ? addStatus(slug, published) : published)]),
    ),
  }
}
