import { selectActions } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useChatPanel = () => {
  const { closeChat } = useReportBuilderStore(selectActions)

  return { closeChat }
}
