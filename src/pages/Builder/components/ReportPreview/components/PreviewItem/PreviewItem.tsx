import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import type { PreviewItemProps } from '@/pages/Builder/components/ReportPreview/components/PreviewItem/types'
import { usePreviewItem } from '@/pages/Builder/components/ReportPreview/components/PreviewItem/usePreviewItem'
import { cn } from '@/utils/cn'

export const PreviewItem = (props: PreviewItemProps) => {
  const { item, onDragEnd } = props
  const { stateClassName, handleSelect, handleRemove, handleDragStart, handleDragOver, handleDrop } =
    usePreviewItem(props)

  return (
    <li
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={onDragEnd}
      className={cn('flex items-center gap-1 rounded-xl py-1 pr-1 pl-2 transition-colors', stateClassName)}
    >
      <span className="cursor-grab text-gray-500" aria-hidden="true">
        <Icon name="drag" size={16} />
      </span>
      <button
        type="button"
        aria-current={item.isSelected}
        onClick={handleSelect}
        className="flex min-h-9 items-center gap-2 rounded-lg bg-transparent px-1.5 text-sm font-bold text-black"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-black font-mono text-xs text-white">
          {item.position}
        </span>
        {item.name}
      </button>
      <IconButton icon="close" label={`Remove ${item.name}`} variant="plain" size={32} iconSize={14} onClick={handleRemove} />
    </li>
  )
}
