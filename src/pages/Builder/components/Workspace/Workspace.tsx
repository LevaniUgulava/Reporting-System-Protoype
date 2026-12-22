import { COLUMN_HEADER } from '@/pages/Builder/const'
import { ManualEditor } from '@/pages/Builder/components/ManualEditor/ManualEditor'
import { useWorkspace } from '@/pages/Builder/components/Workspace/useWorkspace'
import { WorkspaceChat } from '@/pages/Builder/components/WorkspaceChat/WorkspaceChat'
import { WorkspaceModeSwitch } from '@/pages/Builder/components/WorkspaceModeSwitch/WorkspaceModeSwitch'

/** Left column of the template step: change the report by chat (default) or by hand. */
export const Workspace = () => {
  const { isChat } = useWorkspace()

  return (
    <section aria-label="Workspace" className="flex min-w-0 flex-col gap-3">
      <div className={COLUMN_HEADER}>
        <span className="text-[15px] font-extrabold text-black">Workspace</span>
        <WorkspaceModeSwitch />
      </div>
      {isChat ? <WorkspaceChat /> : <ManualEditor />}
    </section>
  )
}
