import { ModuleOrderItem } from '@/pages/Builder/components/ModuleOrder/components/ModuleOrderItem/ModuleOrderItem'
import type { ModuleOrderProps } from '@/pages/Builder/components/ModuleOrder/types'

/** Step 2 of the workspace: the picked modules in report order. */
export const ModuleOrder = ({ items, onSelect, onRemove, onDragStart, onDragOver, onDragEnd }: ModuleOrderProps) => (
  <section aria-labelledby="module-order-title" className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4">
    <div className="flex flex-col gap-0.5">
      <h2 id="module-order-title" className="m-0 text-[15px] font-extrabold text-black">
        2. Report order
      </h2>
      <span className="text-[13px] text-gray-700">
        {items.length === 0
          ? 'No modules yet. Pick modules above.'
          : 'Click a module to choose its elements. Drag to change the order.'}
      </span>
    </div>
    {items.length > 0 && (
      <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
        {items.map((item) => (
          <ModuleOrderItem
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
