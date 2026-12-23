import type { ElementChangeHandler } from '@/pages/Builder/components/elements/types'
import type { ReportElement } from '@/pages/Builder/types'

export interface PlatformTagsProps {
  element: ReportElement
  isEdit: boolean
  onChange?: ElementChangeHandler
}
