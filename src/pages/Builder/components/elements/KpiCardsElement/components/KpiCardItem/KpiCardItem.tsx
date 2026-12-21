import type { KpiCardItemProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/types'
import { useKpiCardItem } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/useKpiCardItem'
import { cn } from '@/utils/cn'

export const KpiCardItem = (props: KpiCardItemProps) => {
  const { card, onDragEnd } = props
  const { stateClassName, handleDragStart, handleDragOver, handleDrop, handleClick } = useKpiCardItem(props)

  return (
    <button
      type="button"
      draggable
      aria-label={`Edit card: ${card.label}`}
      onClick={handleClick}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={onDragEnd}
      className={cn(
        'flex min-w-0 flex-[1_1_130px] cursor-grab flex-col gap-1 rounded-[14px] px-3.5 py-3 text-left transition-[background,opacity,border-color] duration-150',
        stateClassName,
      )}
    >
      <span className="text-xs font-bold tracking-[0.06em] text-gray-600 uppercase">{card.label}</span>
      <span className="text-[22px] font-extrabold text-black">{card.value}</span>
      <span className="text-[13px] text-gray-700">{card.change}</span>
    </button>
  )
}
