import type { WorkspaceModeOption } from '@/pages/Builder/components/WorkspaceModeSwitch/types'

/** Chat comes first: it is the default way to change the report. */
export const WORKSPACE_MODES: WorkspaceModeOption[] = [
  { id: 'chat', label: 'Chat', icon: 'chat' },
  { id: 'manual', label: 'Manual', icon: 'pencil' },
]

export const MODE_OPTION_BASE = 'flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-bold transition-colors'
export const MODE_OPTION_ACTIVE = 'bg-black text-white'
export const MODE_OPTION_IDLE = 'bg-white text-ink hover:bg-gray-100'
