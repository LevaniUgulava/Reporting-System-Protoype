import { IconButton } from '@/components/IconButton/IconButton'
import type { KpiCardItemProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/types'
import { useKpiCardItem } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/useKpiCardItem'
import { cn } from '@/utils/cn'

/** A KPI card in edit mode: drag it to move it, ⋮ opens its settings. */
export const KpiCardItem = (props: KpiCardItemProps) => {
  const { card, onDragEnd } = props
  const { stateClassName, handleDragStart, handleDragOver, handleDrop, handleToggle } = useKpiCardItem(props)

  return (
    <div
      draggable
      role="group"
      aria-label={`Card: ${card.label}`}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={onDragEnd}
      className={cn(
        'relative flex min-w-0 flex-[1_1_130px] cursor-grab flex-col gap-1 rounded-[14px] px-3.5 py-3 text-left transition-[background,opacity,border-color] duration-150',
        stateClassName,
      )}
    >
      <span className="pr-5 text-xs font-bold tracking-[0.06em] text-gray-600 uppercase">{card.label}</span>
      <span className="text-[22px] font-extrabold text-black">{card.value}</span>
      <span className="text-[13px] text-gray-700">{card.change}</span>
      <IconButton
        icon="moreVertical"
        label={`Edit card: ${card.label}`}
        variant="plain"
        size={28}
        iconSize={16}
        aria-haspopup="dialog"
        aria-expanded={card.isEditing}
        onClick={handleToggle}
        className="absolute top-1.5 right-1.5"
      />
    </div>
  )
}
