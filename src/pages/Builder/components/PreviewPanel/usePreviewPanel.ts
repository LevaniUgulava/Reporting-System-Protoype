import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getLiveReportPath } from '@/const/routes'
import {
  DEVICE_FRAME,
  DEVICE_OPTION_ACTIVE,
  DEVICE_OPTION_BASE,
  DEVICE_OPTION_IDLE,
  DEVICE_SCROLL,
  PREVIEW_DEVICES,
} from '@/pages/Builder/components/PreviewPanel/const'
import type { PreviewPanelProps } from '@/pages/Builder/components/PreviewPanel/types'
import {
  selectActions,
  selectIsClientView,
  selectIsEdit,
  selectIsChatPanelShown,
  selectReportSlug,
  selectStep,
} from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'
import { cn } from '@/utils/cn'

export const usePreviewPanel = ({ device }: PreviewPanelProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const reportSlug = useReportBuilderStore(selectReportSlug)
  const step = useReportBuilderStore(selectStep)
  const isEdit = useReportBuilderStore(selectIsEdit)
  const isChatPanelShown = useReportBuilderStore(selectIsChatPanelShown)
  const isClientView = useReportBuilderStore(selectIsClientView)
  const { toggleClientView, openChat } = useReportBuilderStore(selectActions)

  /** Back to the top whenever the previewed page or the device changes. */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [pathname, device])

  return {
    scrollRef,
    /** Edit step with the chat closed: a button to open it again. */
    showOpenChat: step === 'edit' && !isChatPanelShown,
    openChat,
    /** "Preview as client" only matters in the edit step, where the preview has edit controls. */
    showClientToggle: step === 'edit',
    showFilters: isEdit,
    isClientView,
    toggleClientView,
    modeLabel: isEdit ? 'Editing' : 'Client view',
    isDesktop: device === 'desktop',
    /** The link the report gets when it is published. */
    url: `${window.location.host}${getLiveReportPath(reportSlug)}`,
    frameClassName: cn('overflow-hidden bg-gray-50', DEVICE_FRAME[device]),
    scrollClassName: cn('@container overflow-y-auto', DEVICE_SCROLL[device]),
    options: PREVIEW_DEVICES.map((option) => ({
      ...option,
      isActive: option.id === device,
      className: cn(DEVICE_OPTION_BASE, option.id === device ? DEVICE_OPTION_ACTIVE : DEVICE_OPTION_IDLE),
    })),
  }
}
