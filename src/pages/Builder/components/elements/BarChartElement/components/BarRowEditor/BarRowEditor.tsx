import { IconButton } from '@/components/IconButton/IconButton'
import { BAR_FIELD } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/const'
import { cn } from '@/utils/cn'
import type { BarRowEditorProps } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/types'
import { useBarRowEditor } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/useBarRowEditor'

/** One bar in edit mode: name, a live bar, value, remove. */
export const BarRowEditor = (props: BarRowEditorProps) => {
  const { item, width } = props
  const { handleLabelChange, handleValueChange, handleRemove } = useBarRowEditor(props)

  return (
    <div className="flex items-center gap-2">
      <input aria-label="Bar name" value={item.label} onChange={handleLabelChange} className={cn(BAR_FIELD, 'w-40 min-w-0 shrink')} />
      <span className="h-2.5 min-w-10 flex-auto overflow-hidden rounded-[5px] bg-gray-100">
        <span className="block h-full bg-black transition-[width]" style={{ width }} />
      </span>
      <input
        aria-label={`Value of ${item.label}`}
        type="number"
        min={0}
        value={item.value}
        onChange={handleValueChange}
        className={cn(BAR_FIELD, 'w-24 text-right')}
      />
      <IconButton icon="close" label={`Remove ${item.label}`} variant="plain" size={32} iconSize={14} onClick={handleRemove} />
    </div>
  )
}
