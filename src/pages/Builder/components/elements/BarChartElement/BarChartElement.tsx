import { Icon } from '@/components/Icon/Icon'
import { BarRowEditor } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/BarRowEditor'
import { useBarChartElement } from '@/pages/Builder/components/elements/BarChartElement/useBarChartElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

export const BarChartElement = (props: ElementProps) => {
  const { isEdit = false } = props
  const { bars, barViews, isEmpty, changeLabel, changeValue, removeBar, addBar } = useBarChartElement(props)

  if (isEdit) {
    return (
      <div className="flex flex-col gap-2">
        {bars.map((bar, index) => (
          <BarRowEditor
            key={bar.id}
            bar={bar}
            width={barViews[index].width}
            onLabelChange={changeLabel}
            onValueChange={changeValue}
            onRemove={removeBar}
          />
        ))}
        <button
          type="button"
          onClick={addBar}
          className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-gray-300 text-[13px] font-bold text-gray-700 hover:border-gray-500"
        >
          <Icon name="plus" size={16} />
          Add bar
        </button>
      </div>
    )
  }

  if (isEmpty) return <span className="text-[13px] text-gray-500">No data.</span>

  return (
    <div className="flex flex-col gap-2">
      {barViews.map((bar) => (
        <div key={bar.id} className="flex items-center gap-2.5 text-[13px]">
          <span className="flex-[0_0_110px] truncate">{bar.label}</span>
          <span className="h-2.5 flex-auto overflow-hidden rounded-[5px] bg-gray-100">
            <span className="block h-full bg-black" style={{ width: bar.width }} />
          </span>
          <span className="flex-[0_0_56px] text-right">{bar.value}</span>
        </div>
      ))}
    </div>
  )
}
