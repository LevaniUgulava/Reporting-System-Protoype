import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { useBarChartElement } from '@/pages/Builder/components/elements/BarChartElement/useBarChartElement'

export const BarChartElement = ({ element }: ElementProps) => {
  const { bars } = useBarChartElement(element)

  return (
    <div className="flex flex-col gap-2">
      {bars.map((bar) => (
        <div key={bar.label} className="flex items-center gap-2.5 text-[13px]">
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
