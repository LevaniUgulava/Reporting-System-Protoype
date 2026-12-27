import { Card } from '@/components/ui/card'
import type { KpiCardItemProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/types'
import { MoreButton } from '@/pages/Builder/components/elements/MoreButton/MoreButton'
import { useKpiCardItem } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/useKpiCardItem'
import { cn } from '@/utils/cn'

/** A KPI card in edit mode: drag it to move it, ⋮ opens its settings. */
export const KpiCardItem = (props: KpiCardItemProps) => {
  const { card, onDragEnd } = props
  const { stateClassName, handleDragStart, handleDragOver, handleDrop, handleToggle } = useKpiCardItem(props)

  return (
    <Card
      draggable
      role="group"
      aria-label={`Card: ${card.label}`}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={onDragEnd}
      className={cn(
        'relative min-w-0 flex-[1_1_155px] cursor-grab gap-1 px-3.5 py-3 text-left transition-[background,opacity,border-color] duration-150',
        stateClassName,
      )}
    >
      <span className="pr-5 text-xs font-bold tracking-[0.06em] text-muted-foreground uppercase">{card.label}</span>
      <span className="text-[20px] font-extrabold whitespace-nowrap @2xl:text-[22px] text-black">{card.value}</span>
      <span className="text-[13px] text-muted-foreground">{card.change}</span>
      <MoreButton
        label={`Edit card: ${card.label}`}
        isOpen={card.isEditing}
        onClick={handleToggle}
        className="absolute top-1.5 right-1.5"
      />
    </Card>
  )
}
