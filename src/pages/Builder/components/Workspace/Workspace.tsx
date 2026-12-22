import { ElementPicker } from '@/pages/Builder/components/ElementPicker/ElementPicker'
import { ModulePicker } from '@/pages/Builder/components/ModulePicker/ModulePicker'
import { ModuleOrder } from '@/pages/Builder/components/ModuleOrder/ModuleOrder'
import { useWorkspace } from '@/pages/Builder/components/Workspace/useWorkspace'

export const Workspace = () => {
  const { picker, order, elementPicker } = useWorkspace()

  return (
    <section aria-label="Workspace" className="flex min-w-0 flex-col gap-3">
      <span className="px-1 text-[15px] font-extrabold text-black">Workspace</span>
      <ModulePicker items={picker.items} onToggle={picker.toggle} />
      <ModuleOrder
        items={order.items}
        onSelect={order.select}
        onRemove={order.remove}
        onDragStart={order.startDrag}
        onDragOver={order.dragOver}
        onDragEnd={order.endDrag}
      />
      {elementPicker && <ElementPicker module={elementPicker.module} onToggle={elementPicker.toggle} />}
    </section>
  )
}
