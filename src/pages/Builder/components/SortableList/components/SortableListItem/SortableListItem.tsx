import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import { ITEM_CONTENT } from '@/pages/Builder/components/SortableList/components/SortableListItem/const'
import type { SortableListItemProps } from '@/pages/Builder/components/SortableList/components/SortableListItem/types'
import { useSortableListItem } from '@/pages/Builder/components/SortableList/components/SortableListItem/useSortableListItem'
import { cn } from '@/utils/cn'

export const SortableListItem = <K extends string>(props: SortableListItemProps<K>) => {
  const { item, onDragEnd } = props
  const { stateClassName, isSelectable, handleSelect, handleRemove, handleDragStart, handleDragOver, handleDrop } =
    useSortableListItem(props)

  const content = (
    <>
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black font-mono text-xs text-white">
        {item.position}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate">{item.label}</span>
        {item.meta && (
          <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">{item.meta}</span>
        )}
      </span>
    </>
  )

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
      {isSelectable ? (
        <button type="button" aria-current={item.isSelected} onClick={handleSelect} className={ITEM_CONTENT}>
          {content}
        </button>
      ) : (
        <span className={cn(ITEM_CONTENT, 'grow cursor-grab')}>{content}</span>
      )}
      <IconButton
        icon="close"
        label={`Remove ${item.label}`}
        variant="plain"
        size={32}
        iconSize={14}
        onClick={handleRemove}
        className="ml-auto"
      />
    </li>
  )
}
