import { selectIsPublished, selectReportSlug } from '@/pages/Builder/store/selectors'
import type { GetState, PublishActions, SetState } from '@/pages/Builder/store/types'
import { createSnapshot } from '@/pages/Builder/store/utils'
import type { Report } from '@/pages/Builder/types'

/** Stands in for the backend: published reports and snapshots are saved in this browser. */
export const createPublishActions = (set: SetState, get: GetState): PublishActions => ({
  publish: () => {
    const state = get()
    const slug = selectReportSlug(state)
    const report: Report = { ...state.report, slug, status: 'published' }
    set({
      report,
      publishedReports: {
        ...state.publishedReports,
        [slug]: {
          report,
          modules: state.history.present,
          publishedAt: new Date().toISOString(),
          snapshots: state.publishedReports[slug]?.snapshots ?? [],
        },
      },
    })
  },
  /** `syncLiveReport` passes the status on to the live report. */
  unpublish: () => set(({ report }) => ({ report: { ...report, status: 'draft' } })),
  createSnapshot: () => {
    const state = get()
    if (!selectIsPublished(state)) return
    const slug = selectReportSlug(state)
    const published = state.publishedReports[slug]
    set({
      publishedReports: {
        ...state.publishedReports,
        [slug]: { ...published, snapshots: [createSnapshot(state.report, state.history.present), ...published.snapshots] },
      },
    })
  },
})
