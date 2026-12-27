import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { getLiveReportPath, getSnapshotPath } from '@/const/routes'
import type { LiveReportContext } from '@/pages/Builder/pages/LiveReport/types'
import { selectPublishedReport } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useLiveReport = () => {
  const { reportSlug = '', snapshotId } = useParams()
  const { pathname } = useLocation()
  const published = useReportBuilderStore(selectPublishedReport(reportSlug))
  const source = snapshotId ? published?.snapshots.find((snapshot) => snapshot.id === snapshotId) : published
  const title = source?.report.title

  /** Null when the link is wrong or the report is a draft. */
  const context: LiveReportContext | null = source
    ? { ...source, path: snapshotId ? getSnapshotPath(reportSlug, snapshotId) : getLiveReportPath(reportSlug) }
    : null

  /** Every page starts at the top. */
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  /** The browser tab shows the report's name while it is open. */
  useEffect(() => {
    if (!title) return
    const previousTitle = document.title
    document.title = title
    return () => {
      document.title = previousTitle
    }
  }, [title])

  return { context }
}
