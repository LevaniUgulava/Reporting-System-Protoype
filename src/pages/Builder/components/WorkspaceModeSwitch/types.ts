import type { WorkspaceMode } from '@/pages/Builder/types'
import type { IconName } from '@/types/icon'

export interface WorkspaceModeOption {
  id: WorkspaceMode
  label: string
  icon: IconName
}
