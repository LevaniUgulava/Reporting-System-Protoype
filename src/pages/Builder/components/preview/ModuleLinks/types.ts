import type { ModuleKey } from '@/pages/Builder/types'

/** A row of "In this report": links to the module's preview. */
export interface ModuleLinkItem {
  key: ModuleKey
  /** Position as shown, e.g. "01". */
  number: string
  name: string
  question: string
  elementCount: number
  to: string
}

export interface ModuleLinksProps {
  items: ModuleLinkItem[]
}
