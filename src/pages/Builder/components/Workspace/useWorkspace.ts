import { selectWorkspaceMode } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

/** Left column of the template step: the mode decides which editor is shown. */
export const useWorkspace = () => ({
  isChat: useReportBuilderStore(selectWorkspaceMode) === 'chat',
})
