import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ChartFrameProps } from '@/pages/Builder/components/elements/ChartFrame/types'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { GroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/GroupBySelect'
import { MetricInfo } from '@/pages/Builder/components/elements/MetricInfo/MetricInfo'
import { MetricSelect } from '@/pages/Builder/components/elements/MetricSelect/MetricSelect'
import { MoreButton } from '@/pages/Builder/components/elements/MoreButton/MoreButton'

/** Caption and ⋮ settings (metrics, "Split by") around a chart. The chart itself is `children`. */
export const ChartFrame = ({
  caption,
  isEmpty,
  isEdit,
  settings,
  groupByOptions,
  splitBy,
  metrics = 'one',
  children,
}: ChartFrameProps) => (
  <div role="group" aria-label={`Chart: ${caption}`} className="flex min-w-0 flex-col gap-2">
    <div className="flex min-h-7 items-center justify-between gap-2">
      <span className="text-xs font-bold tracking-[0.06em] text-muted-foreground uppercase">{caption}</span>
      {isEdit && <MoreButton label="Edit chart" isOpen={settings.anchor !== null} onClick={settings.toggle} />}
    </div>

    {isEmpty ? <span className="text-[13px] text-muted-foreground">No data.</span> : children}

    {isEdit && settings.anchor && (
      <EditPopover label="Edit chart" anchor={settings.anchor} onClose={settings.close}>
        {settings.details.map((detail) => (
          <div key={detail.id} className="flex flex-col gap-1">
            {metrics !== 'fixed' && (
              <div className="flex items-end gap-1 [&>label]:min-w-0 [&>label]:flex-1">
                <MetricSelect
                  value={detail.metricKey}
                  groupBy={settings.groupBy}
                  splitBy={settings.splitBy}
                  platforms={settings.platforms}
                  allowedMetrics={settings.allowedMetrics}
                  onChange={(metricKey) => settings.changeMetric(detail.id, metricKey)}
                />
                {metrics === 'many' && settings.details.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove metric: ${detail.labelEn}`}
                    onClick={() => settings.removeMetric(detail.id)}
                  >
                    <X />
                  </Button>
                )}
              </div>
            )}
            <MetricInfo metricKey={detail.metricKey} metricVersion={detail.metricVersion} />
          </div>
        ))}
        {metrics === 'many' && settings.canAddMetric && (
          <Button type="button" variant="outline" onClick={settings.addMetric} className="border-dashed border-input shadow-none">
            <Plus />
            Add metric
          </Button>
        )}
        {groupByOptions?.length !== 0 && (
          <GroupBySelect label={splitBy?.groupByLabel} value={settings.groupBy} options={groupByOptions} onChange={settings.changeGroupBy} />
        )}
        {splitBy && settings.canSplit && (
          <GroupBySelect
            label={splitBy.label}
            value={settings.splitBy}
            options={splitBy.options.filter((option) => option !== settings.groupBy)}
            onClear={splitBy.isRequired ? undefined : () => settings.changeSplitBy(null)}
            onChange={settings.changeSplitBy}
          />
        )}
      </EditPopover>
    )}
  </div>
)
