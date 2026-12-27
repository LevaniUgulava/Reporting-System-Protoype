import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { EditDetailPopover } from '@/pages/Builder/components/elements/EditDetailPopover/EditDetailPopover'
import { KpiCardItem } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/KpiCardItem'
import { useKpiCardsElement } from '@/pages/Builder/components/elements/KpiCardsElement/useKpiCardsElement'

export const KpiCardsElement = (props: ElementProps) => {
  const { isEdit = false } = props
  const { cards, toggle, addCard, startDrag, dragOver, endDrag, popover } = useKpiCardsElement(props)

  if (!isEdit) {
    return (
      <div className="flex flex-wrap gap-2.5">
        {cards.map((card) => (
          <Card key={card.id} className="min-w-0 flex-[1_1_130px] gap-1 px-3 py-3 @2xl:px-3.5">
            <span className="text-xs font-bold tracking-[0.06em] text-muted-foreground uppercase">{card.label}</span>
            <span className="text-[20px] font-extrabold whitespace-nowrap @2xl:text-[22px] text-black">{card.value}</span>
            <span className="text-[13px] text-muted-foreground">{card.change}</span>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2.5">
        {cards.map((card) => (
          <KpiCardItem
            key={card.id}
            card={card}
            onToggle={toggle}
            onDragStart={startDrag}
            onDragOver={dragOver}
            onDragEnd={endDrag}
          />
        ))}
        <Button
          type="button"
          variant="outline"
          aria-label="Add card"
          onClick={addCard}
          className="h-auto min-h-14 flex-[1_0_56px] rounded-xl border-dashed border-input shadow-none"
        >
          <Plus />
        </Button>
      </div>
      <span className="text-[13px] text-muted-foreground">Use ⋮ to edit a card, drag it to move it.</span>
      {popover && <EditDetailPopover key={popover.detail.id} noun="card" {...popover} />}
    </div>
  )
}
