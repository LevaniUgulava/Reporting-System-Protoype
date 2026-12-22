import { SortableListItem } from '@/pages/Builder/components/SortableList/components/SortableListItem/SortableListItem'
import type { SortableListProps } from '@/pages/Builder/components/SortableList/types'
import { useSortableList } from '@/pages/Builder/components/SortableList/useSortableList'

/** A titled list whose rows can be dragged to reorder, removed with ×, and optionally selected. */
export const SortableList = <K extends string>(props: SortableListProps<K>) => {
  const { title, items, onSelect, onRemove, onDragStart, onDragOver, onDragEnd } = props
  const { titleId, isEmpty, description, listClassName } = useSortableList(props)

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4">
      <div className="flex flex-col gap-0.5">
        <h2 id={titleId} className="m-0 text-[15px] font-extrabold text-black">
          {title}
        </h2>
        <span className="text-[13px] text-gray-700">{description}</span>
      </div>
      {!isEmpty && (
        <ol className={listClassName}>
          {items.map((item) => (
            <SortableListItem
              key={item.key}
              item={item}
              onSelect={onSelect}
              onRemove={onRemove}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDragEnd={onDragEnd}
            />
          ))}
        </ol>
      )}
    </section>
  )
}
