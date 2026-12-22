import type { ChatMessageItemProps } from '@/pages/Builder/components/WorkspaceChat/components/ChatMessageItem/types'

/** One line of the chat, styled per role as in the BuilderChat design. */
export const ChatMessageItem = ({ message }: ChatMessageItemProps) => {
  if (message.role === 'event') {
    return (
      <div className="flex items-center gap-2 text-xs text-gray-700">
        <span className="h-px flex-auto bg-gray-150" />
        <span className="text-center">{message.text}</span>
        <span className="h-px flex-auto bg-gray-150" />
      </div>
    )
  }

  if (message.role === 'user') {
    return (
      <div className="max-w-[88%] self-end rounded-[16px_16px_4px_16px] bg-black px-3.5 py-2.5 text-sm leading-normal text-white">
        {message.text}
      </div>
    )
  }

  return (
    <div className="flex max-w-[94%] items-start gap-2 self-start">
      <span
        aria-hidden="true"
        className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-red text-[11px] font-extrabold text-white"
      >
        AI
      </span>
      <div className="rounded-[16px_16px_16px_4px] border border-border bg-gray-50 px-3.5 py-2.5 text-sm leading-normal">
        {message.text}
      </div>
    </div>
  )
}
