import { Button } from '@/components/Button/Button'
import { ChatMessageItem } from '@/pages/Builder/components/WorkspaceChat/components/ChatMessageItem/ChatMessageItem'
import { CHAT_INPUT } from '@/pages/Builder/components/WorkspaceChat/const'
import { useWorkspaceChat } from '@/pages/Builder/components/WorkspaceChat/useWorkspaceChat'

/** Chat mode of the workspace, from the BuilderChat design. UI only in the prototype. */
export const WorkspaceChat = () => {
  const { messages, draft, canSend, handleDraftChange, send } = useWorkspaceChat()

  return (
    <section aria-label="Chat" className="flex flex-col gap-3.5 rounded-[20px] border border-border bg-white p-[18px]">
      <p className="m-0 text-[13px] leading-normal text-gray-700">
        Use chat for bigger changes. Small edits work straight in the report.
      </p>
      <div className="flex flex-col gap-3">
        {messages.map((message) => (
          <ChatMessageItem key={message.id} message={message} />
        ))}
      </div>
      <form onSubmit={send} className="flex items-center gap-2 border-t border-border pt-3.5">
        <input
          aria-label="Message"
          placeholder="Describe a change"
          value={draft}
          onChange={handleDraftChange}
          className={CHAT_INPUT}
        />
        <Button type="submit" disabled={!canSend}>
          Send
        </Button>
      </form>
    </section>
  )
}
