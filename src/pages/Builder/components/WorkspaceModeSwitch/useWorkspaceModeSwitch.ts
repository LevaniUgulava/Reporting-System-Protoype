import {
  MODE_OPTION_ACTIVE,
  MODE_OPTION_BASE,
  MODE_OPTION_IDLE,
  WORKSPACE_MODES,
} from '@/pages/Builder/components/WorkspaceModeSwitch/const'
import { selectActions, selectWorkspaceMode } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import { cn } from '@/utils/cn'

export const useWorkspaceModeSwitch = () => {
  const mode = useReportBuilderStore(selectWorkspaceMode)
  const { setWorkspaceMode } = useReportBuilderStore(selectActions)

  return {
    options: WORKSPACE_MODES.map((option) => ({
      ...option,
      isActive: option.id === mode,
      className: cn(MODE_OPTION_BASE, option.id === mode ? MODE_OPTION_ACTIVE : MODE_OPTION_IDLE),
    })),
    setMode: setWorkspaceMode,
  }
}
