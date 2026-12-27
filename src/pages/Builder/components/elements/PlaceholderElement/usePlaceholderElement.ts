import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ReportElement } from '@/pages/Builder/types'

export const usePlaceholderElement = (element: ReportElement) => ({
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
})
