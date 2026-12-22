import type { PreviewActions, SetState } from '@/pages/Builder/store/types'

export const createPreviewActions = (set: SetState): PreviewActions => ({
  setDevice: (device) => set({ device }),
})
