import { Outlet } from 'react-router-dom'
import { BuilderHeader } from '@/pages/Builder/components/BuilderHeader/BuilderHeader'
import { ChatPanel } from '@/pages/Builder/components/ChatPanel/ChatPanel'
import { useBuilderLayout } from '@/pages/Builder/components/BuilderLayout/useBuilderLayout'
import { PreviewPanel } from '@/pages/Builder/components/PreviewPanel/PreviewPanel'
import { Workspace } from '@/pages/Builder/components/Workspace/Workspace'
import { cn } from '@/utils/cn'

/**
 * Step 1 (template): workspace on the left, preview on the right.
 * Step 2 (edit): the preview has edit controls. The chat sits on the left; × closes it and the
 * preview takes the full width, "Open chat" in the preview toolbar brings it back.
 * The preview's page (landing or one module) comes from the nested route in <Outlet />.
 */
export const BuilderLayout = () => {
  const { leftColumn, device, setDevice, gridClassName } = useBuilderLayout()

  return (
    <div className="flex flex-col gap-5 px-[clamp(16px,2.5vw,32px)] pt-6 pb-8">
      <BuilderHeader />
      <div className={cn('grid items-start gap-6', gridClassName)}>
        {leftColumn === 'workspace' && <Workspace />}
        {leftColumn === 'chat' && <ChatPanel />}
        <PreviewPanel device={device} onDeviceChange={setDevice}>
          <Outlet />
        </PreviewPanel>
      </div>
    </div>
  )
}
