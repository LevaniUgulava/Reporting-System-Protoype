import { BUILDER_GRID } from '@/pages/Builder/const'
import { useReportBuilder } from '@/pages/Builder/hooks/useReportBuilder'

export const useBuilderLayout = () => {
  const { step, device, setDevice } = useReportBuilder()

  return {
    isTemplateStep: step === 'template',
    device,
    setDevice,
    gridClassName: BUILDER_GRID[device],
  }
}
