import { useOutletContext, useParams } from 'react-router-dom'
import type { LiveReportContext } from '@/pages/Builder/pages/LiveReport/types'

export const useLiveReportModule = () => {
  const { moduleKey } = useParams()
  const { report, modules, data, path } = useOutletContext<LiveReportContext>()

  return {
    hasModule: modules.some((module) => module.key === moduleKey),
    page: { report, modules, data, moduleKey, backTo: path, getModulePath: (key: string) => `${path}/modules/${key}` },
  }
}
