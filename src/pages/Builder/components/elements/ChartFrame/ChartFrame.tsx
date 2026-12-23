import { IconButton } from '@/components/IconButton/IconButton'
import type { ChartFrameProps } from '@/pages/Builder/components/elements/ChartFrame/types'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { GroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/GroupBySelect'
import { MetricInfo } from '@/pages/Builder/components/elements/MetricInfo/MetricInfo'
import { MetricSelect } from '@/pages/Builder/components/elements/MetricSelect/MetricSelect'

/** Caption and ⋮ settings (metric, "Split by") around a chart with one metric. The chart itself is `children`. */
export const ChartFrame = ({
  caption,
  isEmpty,
  isEdit,
  settings,
  groupByOptions,
  canChangeMetric = true,
  children,
}: ChartFrameProps) => (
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

    {isEmpty ? <span className="text-[13px] text-gray-500">No data.</span> : children}

    {isEdit && settings.anchor && (
      <EditPopover label="Edit chart" anchor={settings.anchor} onClose={settings.close}>
        {canChangeMetric && (
          <MetricSelect
            value={settings.detail?.metricKey ?? null}
            groupBy={settings.groupBy}
            platforms={settings.platforms}
            onChange={settings.changeMetric}
          />
        )}
        <GroupBySelect value={settings.groupBy} options={groupByOptions} onChange={settings.changeGroupBy} />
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
