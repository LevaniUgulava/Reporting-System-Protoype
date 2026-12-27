import { getLiveReportPath, getSnapshotPath } from '@/const/routes'
import { formatDateTime } from '@/pages/Builder/reportPeriod/utils'
import { selectActions, selectIsPublished, selectReport, selectReportSlug, selectSnapshots } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** Last step: the report's status, its live link and its snapshots. */
export const useShareBar = () => {
  const { title } = useReportBuilderStore(selectReport)
  const slug = useReportBuilderStore(selectReportSlug)
  const isPublished = useReportBuilderStore(selectIsPublished)
  const [latest, ...older] = useReportBuilderStore(selectSnapshots).map(({ id, createdAt, report }) => ({
    id,
    title: report.title,
    createdAt: formatDateTime(createdAt),
    path: getSnapshotPath(slug, id),
  }))
  const { publish, unpublish, createSnapshot } = useReportBuilderStore(selectActions)

  return {
    title,
    isPublished,
    livePath: getLiveReportPath(slug),
    latestSnapshot: latest ?? null,
    olderSnapshots: older,
    changeStatus: (isOn: boolean) => (isOn ? publish() : unpublish()),
    createSnapshot,
  }
}
