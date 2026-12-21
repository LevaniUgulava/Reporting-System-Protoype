import { Button } from '@/components/Button/Button'
import { Icon } from '@/components/Icon/Icon'
import { ElementPicker } from '@/pages/Builder/components/ElementPicker/ElementPicker'
import { ModulePicker } from '@/pages/Builder/components/ModulePicker/ModulePicker'
import { ReportPreview } from '@/pages/Builder/components/ReportPreview/ReportPreview'
import { useWorkspace } from '@/pages/Builder/components/Workspace/useWorkspace'

export const Workspace = () => {
  const { picker, order, elementPicker, canStartEditing, startEditing } = useWorkspace()

  return (
    <section aria-label="Workspace" className="flex min-w-0 flex-col gap-3">
      <span className="px-1 text-[15px] font-extrabold text-black">Workspace</span>
      <ModulePicker items={picker.items} onToggle={picker.toggle} />
      <ReportPreview
        items={order.items}
        onSelect={order.select}
        onRemove={order.remove}
        onDragStart={order.startDrag}
        onDragOver={order.dragOver}
        onDragEnd={order.endDrag}
      />
      {elementPicker && <ElementPicker module={elementPicker.module} onToggle={elementPicker.toggle} />}
      <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-white p-4">
        <Button variant="dark" className="w-full" disabled={!canStartEditing} onClick={startEditing}>
          Done, start editing
          <Icon name="chevronRight" size={16} />
        </Button>
        <span className="text-center text-[13px] text-gray-600">
          {canStartEditing
            ? 'The workspace collapses and the report opens for editing.'
            : 'Choose at least one module first.'}
        </span>
      </div>
    </section>
  )
}
