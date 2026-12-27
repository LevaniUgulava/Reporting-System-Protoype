import { useOutletContext } from 'react-router-dom'
import type { LiveReportContext } from '@/pages/Builder/pages/LiveReport/types'

export const useLiveReportLanding = () => {
  const { report, modules, path } = useOutletContext<LiveReportContext>()

  return { report, modules, getModulePath: (moduleKey: string) => `${path}/modules/${moduleKey}` }
}
