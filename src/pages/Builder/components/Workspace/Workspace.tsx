import { ElementPicker } from '@/pages/Builder/components/ElementPicker/ElementPicker'
import { ModulePicker } from '@/pages/Builder/components/ModulePicker/ModulePicker'
import { SortableList } from '@/pages/Builder/components/SortableList/SortableList'
import { useWorkspace } from '@/pages/Builder/components/Workspace/useWorkspace'

export const Workspace = () => {
  const { picker, moduleOrder, elementPicker, elementOrder } = useWorkspace()

  return (
    <section aria-label="Workspace" className="flex min-w-0 flex-col gap-3">
      <span className="px-1 text-[15px] font-extrabold text-black">Workspace</span>
      <ModulePicker items={picker.items} onToggle={picker.toggle} />
      <SortableList
        title="2. Report order"
        hint="Click a module to choose its elements. Drag to change the order."
        emptyText="No modules yet. Pick modules above."
        items={moduleOrder.items}
        onSelect={moduleOrder.select}
        onRemove={moduleOrder.remove}
        onDragStart={moduleOrder.startDrag}
        onDragOver={moduleOrder.dragOver}
        onDragEnd={moduleOrder.endDrag}
      />
      {elementPicker && <ElementPicker module={elementPicker.module} onToggle={elementPicker.toggle} />}
      {elementOrder && (
        <SortableList
          title={elementOrder.title}
          hint="Drag to change the order of the elements in this module."
          emptyText="No elements chosen. Tick elements above."
          direction="column"
          items={elementOrder.items}
          onRemove={elementOrder.remove}
          onDragStart={elementOrder.startDrag}
          onDragOver={elementOrder.dragOver}
          onDragEnd={elementOrder.endDrag}
        />
      )}
    </section>
  )
}
