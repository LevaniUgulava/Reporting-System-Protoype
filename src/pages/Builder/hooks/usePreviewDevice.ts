import { STORAGE_KEYS } from '@/const/storage'
import { useLocalStorageState } from '@/hooks/useLocalStorageState'
import type { PreviewDevice } from '@/pages/Builder/types'

/** Phone or desktop preview, remembered across reloads. */
export const usePreviewDevice = () => {
  const [device, setDevice] = useLocalStorageState<PreviewDevice>(STORAGE_KEYS.previewDevice, 'phone')

  return { device, setDevice }
}
