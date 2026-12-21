import { Outlet } from 'react-router-dom'
import { BuilderHeader } from '@/pages/Builder/components/BuilderHeader/BuilderHeader'
import { useBuilderLayout } from '@/pages/Builder/components/BuilderLayout/useBuilderLayout'
import { PreviewPanel } from '@/pages/Builder/components/PreviewPanel/PreviewPanel'
import { Workspace } from '@/pages/Builder/components/Workspace/Workspace'
import { WorkspaceSummary } from '@/pages/Builder/components/WorkspaceSummary/WorkspaceSummary'
import { cn } from '@/utils/cn'

/**
 * Step 1 (template): workspace on the left, preview on the right.
 * Step 2 (edit): workspace collapsed to a summary bar, preview full width with edit controls.
 * The preview's page (landing or one module) comes from the nested route in <Outlet />.
 */
export const BuilderLayout = () => {
  const { isTemplateStep, device, setDevice, gridClassName } = useBuilderLayout()

  return (
    <div className="flex flex-col gap-5 px-[clamp(16px,2.5vw,32px)] pt-6 pb-8">
      <BuilderHeader />
      {isTemplateStep ? (
        <div className={cn('grid items-start gap-6', gridClassName)}>
          <Workspace />
          <PreviewPanel device={device} onDeviceChange={setDevice}>
            <Outlet />
          </PreviewPanel>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <WorkspaceSummary />
          <PreviewPanel device={device} onDeviceChange={setDevice}>
            <Outlet />
          </PreviewPanel>
        </div>
      )}
    </div>
  )
}
