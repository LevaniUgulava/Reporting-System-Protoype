import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { PREVIEW_DEVICES, PREVIEW_URL } from '@/pages/Builder/const'
import {
  DEVICE_FRAME,
  DEVICE_OPTION_ACTIVE,
  DEVICE_OPTION_BASE,
  DEVICE_OPTION_IDLE,
  DEVICE_SCROLL,
} from '@/pages/Builder/components/PreviewPanel/const'
import type { PreviewPanelProps } from '@/pages/Builder/components/PreviewPanel/types'
import { cn } from '@/utils/cn'

export const usePreviewPanel = ({ device }: PreviewPanelProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  /** Back to the top whenever the previewed page or the device changes. */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [pathname, device])

  return {
    scrollRef,
    isDesktop: device === 'desktop',
    url: PREVIEW_URL,
    frameClassName: cn('overflow-hidden bg-gray-50', DEVICE_FRAME[device]),
    scrollClassName: cn('@container overflow-y-auto', DEVICE_SCROLL[device]),
    options: PREVIEW_DEVICES.map((option) => ({
      ...option,
      isActive: option.id === device,
      className: cn(DEVICE_OPTION_BASE, option.id === device ? DEVICE_OPTION_ACTIVE : DEVICE_OPTION_IDLE),
    })),
  }
}
