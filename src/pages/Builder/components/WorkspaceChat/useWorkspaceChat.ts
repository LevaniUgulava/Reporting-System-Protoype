import { useState, type ChangeEvent, type FormEvent } from 'react'
import { selectActions, selectMessages } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** UI-only chat: messages live in the store (shared by both steps); the typed draft is local. */
export const useWorkspaceChat = () => {
  const messages = useReportBuilderStore(selectMessages)
  const { sendMessage } = useReportBuilderStore(selectActions)
  const [draft, setDraft] = useState('')

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    sendMessage(text)
    setDraft('')
  }

  return {
    messages,
    draft,
    canSend: draft.trim().length > 0,
    handleDraftChange: (event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value),
    send,
  }
}
