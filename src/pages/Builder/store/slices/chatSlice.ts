import { CHAT_NOT_CONNECTED_REPLY } from '@/pages/Builder/store/const'
import type { ChatActions, SetState } from '@/pages/Builder/store/types'

export const createChatActions = (set: SetState): ChatActions => ({
  sendMessage: (text) =>
    set((state) => ({
      messages: [
        ...state.messages,
        { id: crypto.randomUUID(), role: 'user', text },
        { id: crypto.randomUUID(), role: 'assistant', text: CHAT_NOT_CONNECTED_REPLY },
      ],
    })),
})
