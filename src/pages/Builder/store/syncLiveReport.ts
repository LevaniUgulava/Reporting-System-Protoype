import type { StoreApi } from 'zustand'
import type { ReportBuilderState } from '@/pages/Builder/store/types'

/** Keeps the live report equal to the report being built, so its link shows every edit and follows the status. Snapshots never change. */
export const syncLiveReport = ({ subscribe, setState }: Pick<StoreApi<ReportBuilderState>, 'subscribe' | 'setState'>) =>
  subscribe(({ report, history, publishedReports }) => {
    const published = report.slug !== null && publishedReports[report.slug]
    if (!published || (published.report === report && published.modules === history.present)) return
    setState({
      publishedReports: { ...publishedReports, [report.slug as string]: { ...published, report, modules: history.present } },
    })
  })
