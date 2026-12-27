import { BUILDER_GRID } from '@/pages/Builder/components/BuilderLayout/const'
import type { LeftColumn } from '@/pages/Builder/components/BuilderLayout/types'
import { selectActions, selectDevice, selectIsChatPanelShown, selectStep } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const useBuilderLayout = () => {
  const step = useReportBuilderStore(selectStep)
  const isChatPanelShown = useReportBuilderStore(selectIsChatPanelShown)
  const device = useReportBuilderStore(selectDevice)
  const { setDevice } = useReportBuilderStore(selectActions)

  const leftColumn: LeftColumn = step === 'setup' ? 'setup' : step === 'template' ? 'workspace' : isChatPanelShown ? 'chat' : null

  return {
    isShareStep: step === 'share',
    leftColumn,
    device,
    setDevice,
    /** One column when the preview is alone (edit step, chat closed). */
    gridClassName: leftColumn ? BUILDER_GRID[device] : undefined,
  }
}
