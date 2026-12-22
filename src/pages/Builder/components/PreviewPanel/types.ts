import type { ReactNode } from 'react'
import type { PreviewDevice } from '@/pages/Builder/types'
import type { IconName } from '@/types/icon'

export interface PreviewPanelProps {
  device: PreviewDevice
  onDeviceChange: (device: PreviewDevice) => void
  children: ReactNode
}

export interface DeviceOption {
  id: PreviewDevice
  label: string
  icon: IconName
}
