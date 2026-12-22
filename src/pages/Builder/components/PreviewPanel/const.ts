import type { DeviceOption } from '@/pages/Builder/components/PreviewPanel/types'
import type { PreviewDevice } from '@/pages/Builder/types'

export const PREVIEW_DEVICES: DeviceOption[] = [
  { id: 'phone', label: 'Phone', icon: 'phone' },
  { id: 'desktop', label: 'Desktop', icon: 'desktop' },
]

export const DEVICE_FRAME: Record<PreviewDevice, string> = {
  phone: 'mx-auto w-full max-w-[420px] rounded-[32px] border-[6px] border-black',
  desktop: 'w-full rounded-xl border border-gray-300 shadow-sm',
}

export const DEVICE_SCROLL: Record<PreviewDevice, string> = {
  phone: 'max-h-[calc(100vh-8rem)] px-4 pt-4 pb-10',
  desktop: 'max-h-[calc(100vh-10.5rem)] px-6 pt-6 pb-12',
}

export const DEVICE_OPTION_BASE = 'flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-bold transition-colors'
export const DEVICE_OPTION_ACTIVE = 'bg-black text-white'
export const DEVICE_OPTION_IDLE = 'bg-white text-ink hover:bg-gray-100'
