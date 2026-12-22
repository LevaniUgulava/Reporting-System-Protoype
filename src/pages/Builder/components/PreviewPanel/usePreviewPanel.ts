import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { REPORT } from '@/pages/Builder/const'
import {
  DEVICE_FRAME,
  DEVICE_OPTION_ACTIVE,
  DEVICE_OPTION_BASE,
  DEVICE_OPTION_IDLE,
  DEVICE_SCROLL,
  PREVIEW_DEVICES,
} from '@/pages/Builder/components/PreviewPanel/const'
import type { PreviewPanelProps } from '@/pages/Builder/components/PreviewPanel/types'
import { selectActions, selectIsClientView, selectIsEdit, selectStep } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import { cn } from '@/utils/cn'

export const usePreviewPanel = ({ device }: PreviewPanelProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const step = useReportBuilderStore(selectStep)
  const isEdit = useReportBuilderStore(selectIsEdit)
  const isClientView = useReportBuilderStore(selectIsClientView)
  const { toggleClientView } = useReportBuilderStore(selectActions)

  /** Back to the top whenever the previewed page or the device changes. */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [pathname, device])

  return {
    scrollRef,
    /** "Preview as client" only matters in the edit step. */
    showClientToggle: step === 'edit',
    isClientView,
    toggleClientView,
    modeLabel: isEdit ? 'Editing' : 'Client view',
    isDesktop: device === 'desktop',
    url: REPORT.url,
    frameClassName: cn('overflow-hidden bg-gray-50', DEVICE_FRAME[device]),
    scrollClassName: cn('@container overflow-y-auto', DEVICE_SCROLL[device]),
    options: PREVIEW_DEVICES.map((option) => ({
      ...option,
      isActive: option.id === device,
      className: cn(DEVICE_OPTION_BASE, option.id === device ? DEVICE_OPTION_ACTIVE : DEVICE_OPTION_IDLE),
    })),
  }
}
