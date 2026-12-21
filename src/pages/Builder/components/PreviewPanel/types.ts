import type { ReactNode } from 'react'
import type { PreviewDevice } from '@/pages/Builder/types'

export interface PreviewPanelProps {
  device: PreviewDevice
  onDeviceChange: (device: PreviewDevice) => void
  children: ReactNode
}
