import { IconButton } from '@/components/IconButton/IconButton'
import { COLUMN_HEADER } from '@/pages/Builder/const'
import { useChatPanel } from '@/pages/Builder/components/ChatPanel/useChatPanel'
import { WorkspaceChat } from '@/pages/Builder/components/WorkspaceChat/WorkspaceChat'

/** Edit step: the chat next to the preview. × closes it and the preview takes the full width. */
export const ChatPanel = () => {
  const { closeChat } = useChatPanel()

  return (
    <section aria-label="Chat" className="flex min-w-0 flex-col gap-3">
      <div className={COLUMN_HEADER}>
        <span className="text-[15px] font-extrabold text-black">Chat</span>
        <IconButton icon="close" label="Close chat" size={32} iconSize={15} onClick={closeChat} />
      </div>
      <WorkspaceChat />
    </section>
  )
}
