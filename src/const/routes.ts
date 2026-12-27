export const ROUTES = {
  builder: '/builder',
  /** Relative to `builder`: one module's preview page. */
  builderModule: 'modules/:moduleKey',
  /** The published report, as the client opens it: a full page without the app around it. */
  liveReport: '/reports/:reportSlug',
  /** A static copy of the published report. */
  snapshot: '/reports/:reportSlug/snapshots/:snapshotId',
  /** Relative to `liveReport` and `snapshot`: one module. */
  liveReportModule: 'modules/:moduleKey',
} as const

export const getBuilderModulePath = (moduleKey: string) => `${ROUTES.builder}/modules/${moduleKey}`

export const getLiveReportPath = (slug: string) => `/reports/${slug}`

export const getSnapshotPath = (slug: string, snapshotId: string) => `${getLiveReportPath(slug)}/snapshots/${snapshotId}`
