import { ELEMENT_TEMPLATE_BY_KEY, NEW_REPORT } from '@/pages/Builder/const'
import type { PreviewState, PublishState } from '@/pages/Builder/store/types'
import type { PublishedReport, ReportModule } from '@/pages/Builder/types'

type PersistedState = PreviewState & PublishState

/** Before version 2 an element had no type: it was found in the template. */
const addElementTypes = (module: ReportModule): ReportModule => ({
  ...module,
  elements: Object.fromEntries(
    Object.entries(module.elements).map(([key, element]) => [key, { ...element, type: ELEMENT_TEMPLATE_BY_KEY[key].type }]),
  ),
})

/**
 * Updates reports published by an older version of the app:
 * - version 0 had no period and comparison (they were all October against September)
 * - version 1 had no element types
 * - version 2 had no snapshots
 * - version 3 had no status (every saved report was published)
 */
export const migratePersistedState = (saved: unknown, version: number): PersistedState => {
  const state = saved as PersistedState
  if (version >= 4) return state

  const migrate = (slug: string, published: PublishedReport): PublishedReport => ({
    publishedAt: published.publishedAt,
    snapshots: (published.snapshots ?? []).map((snapshot) => ({ ...snapshot, report: { ...snapshot.report, status: 'published' } })),
    report: { ...(version === 0 ? { ...NEW_REPORT, slug } : published.report), status: 'published' },
    modules: version < 2 ? published.modules.map(addElementTypes) : published.modules,
  })

  return {
    ...state,
    publishedReports: Object.fromEntries(
      Object.entries(state.publishedReports ?? {}).map(([slug, published]) => [slug, migrate(slug, published)]),
    ),
  }
}
