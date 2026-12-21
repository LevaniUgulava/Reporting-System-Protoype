import { Outlet } from 'react-router-dom'
import { BuilderHeader } from '@/pages/Builder/components/BuilderHeader/BuilderHeader'
import { PreviewPanel } from '@/pages/Builder/components/PreviewPanel/PreviewPanel'
import { ReportBuilderProvider } from '@/pages/Builder/components/ReportBuilderProvider/ReportBuilderProvider'
import { Workspace } from '@/pages/Builder/components/Workspace/Workspace'
import { useBuilder } from '@/pages/Builder/useBuilder'
import { cn } from '@/utils/cn'

/**
 * Builder layout: workspace on the left, live client preview (phone or desktop) on the right.
 * The preview's page (landing or one module) comes from the nested route in <Outlet />.
 */
export const Builder = () => {
  const { device, setDevice, gridClassName } = useBuilder()

  return (
    <ReportBuilderProvider>
      <div className="flex flex-col gap-5 px-[clamp(16px,2.5vw,32px)] pt-6 pb-8">
        <BuilderHeader />
        <div className={cn('grid items-start gap-6', gridClassName)}>
          <Workspace />
          <PreviewPanel device={device} onDeviceChange={setDevice}>
            <Outlet />
          </PreviewPanel>
        </div>
      </div>
    </ReportBuilderProvider>
  )
}
