import type { ModuleKey, PreviewItemView } from '@/pages/Builder/types'

export interface ReportPreviewProps {
  items: PreviewItemView[]
  onSelect: (key: ModuleKey) => void
  onRemove: (key: ModuleKey) => void
  onDragStart: (key: ModuleKey) => void
  onDragOver: (key: ModuleKey) => void
  onDragEnd: () => void
}
