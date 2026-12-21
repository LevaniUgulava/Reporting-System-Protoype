import { BUILDER_GRID } from '@/pages/Builder/const'
import { usePreviewDevice } from '@/pages/Builder/hooks/usePreviewDevice'

export const useBuilder = () => {
  const { device, setDevice } = usePreviewDevice()

  return { device, setDevice, gridClassName: BUILDER_GRID[device] }
}
