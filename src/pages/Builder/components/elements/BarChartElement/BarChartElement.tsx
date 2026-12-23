import { IconButton } from '@/components/IconButton/IconButton'
import { useBarChartElement } from '@/pages/Builder/components/elements/BarChartElement/useBarChartElement'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { GroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/GroupBySelect'
import { MetricInfo } from '@/pages/Builder/components/elements/MetricInfo/MetricInfo'
import { MetricSelect } from '@/pages/Builder/components/elements/MetricSelect/MetricSelect'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one bar per group. In edit mode ⋮ opens the metric and "Split by". */
export const BarChartElement = (props: ElementProps) => {
  const { isEdit = false } = props
  const { bars, caption, settings } = useBarChartElement(props)

  return (
    <div role="group" aria-label={`Chart: ${caption}`} className="flex flex-col gap-2">
      <div className="flex min-h-7 items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-[0.06em] text-gray-600 uppercase">{caption}</span>
        {isEdit && (
          <IconButton
            icon="moreVertical"
            label="Edit chart"
            variant="plain"
            size={28}
            iconSize={16}
            aria-haspopup="dialog"
            aria-expanded={settings.anchor !== null}
            onClick={settings.toggle}
          />
        )}
      </div>

      {bars.length === 0 && <span className="text-[13px] text-gray-500">No data.</span>}
      {bars.map((bar) => (
        <div key={bar.label} className="flex items-center gap-2.5 text-[13px]">
          <span className="flex-[0_0_110px] truncate">{bar.label}</span>
          <span className="h-2.5 flex-auto overflow-hidden rounded-[5px] bg-gray-100">
            <span className="block h-full bg-black transition-[width]" style={{ width: bar.width }} />
          </span>
          <span className="flex-[0_0_84px] text-right">{bar.value}</span>
        </div>
      ))}

      {isEdit && settings.anchor && (
        <EditPopover label="Edit chart" anchor={settings.anchor} onClose={settings.close}>
          <MetricSelect
            value={settings.detail?.metricKey ?? null}
            groupBy={settings.groupBy}
            platforms={settings.platforms}
            onChange={settings.changeMetric}
          />
          <GroupBySelect value={settings.groupBy} onChange={settings.changeGroupBy} />
          {settings.detail && (
            <MetricInfo
              key={settings.detail.metricKey}
              metricKey={settings.detail.metricKey}
              metricVersion={settings.detail.metricVersion}
            />
          )}
        </EditPopover>
      )}
    </div>
  )
}
