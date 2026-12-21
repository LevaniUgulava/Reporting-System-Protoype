import { Icon } from '@/components/Icon/Icon'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { EditCardDialog } from '@/pages/Builder/components/elements/KpiCardsElement/components/EditCardDialog/EditCardDialog'
import { KpiCardItem } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/KpiCardItem'
import { useKpiCardsElement } from '@/pages/Builder/components/elements/KpiCardsElement/useKpiCardsElement'

export const KpiCardsElement = ({ element }: ElementProps) => {
  const { cards, lastChange, openCard, addCard, startDrag, dragOver, endDrag, dialog } = useKpiCardsElement(element)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2.5">
        {cards.map((card) => (
          <KpiCardItem
            key={card.id}
            card={card}
            onOpen={openCard}
            onDragStart={startDrag}
            onDragOver={dragOver}
            onDragEnd={endDrag}
          />
        ))}
        <button
          type="button"
          aria-label="Add card"
          onClick={addCard}
          className="flex min-h-24 flex-[0_0_56px] items-center justify-center rounded-[14px] border-2 border-dashed border-gray-300 bg-transparent text-gray-700 hover:border-gray-500"
        >
          <Icon name="plus" size={18} />
        </button>
      </div>
      <span className="text-[13px] font-bold text-red-dark" aria-live="polite">
        {lastChange}
      </span>
      {dialog && <EditCardDialog {...dialog} />}
    </div>
  )
}
