import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { FIELD_INPUT, FIELD_LABEL } from '@/pages/Builder/components/elements/EditPopover/const'
import type { EditDetailPopoverProps } from '@/pages/Builder/components/elements/EditDetailPopover/types'
import { useEditDetailPopover } from '@/pages/Builder/components/elements/EditDetailPopover/useEditDetailPopover'
import { MetricInfo } from '@/pages/Builder/components/elements/MetricInfo/MetricInfo'
import { MetricSelect } from '@/pages/Builder/components/elements/MetricSelect/MetricSelect'

/** Settings of one detail (a KPI card or a table column): its metric and names. */
export const EditDetailPopover = (props: EditDetailPopoverProps) => {
  const { noun, detail, groupBy, platforms, anchor, onClose } = props
  const { metric, handleMetricChange, handleNameEnChange, handleNameKaChange, handleRemove } = useEditDetailPopover(props)

  return (
    <EditPopover label={`Edit ${noun}`} anchor={anchor} onClose={onClose}>
      <MetricSelect value={detail.metricKey} groupBy={groupBy} platforms={platforms} onChange={handleMetricChange} />
      <label className={FIELD_LABEL}>
        Name (English)
        <input type="text" value={detail.labelEn} placeholder={metric.nameEn} onChange={handleNameEnChange} className={FIELD_INPUT} />
      </label>
      <label className={FIELD_LABEL}>
        Name (Georgian)
        <input
          type="text"
          lang="ka"
          value={detail.labelKa}
          placeholder={metric.nameKa}
          onChange={handleNameKaChange}
          className={FIELD_INPUT}
        />
      </label>
      <MetricInfo key={detail.metricKey} metricKey={detail.metricKey} metricVersion={detail.metricVersion} />
      <button
        type="button"
        onClick={handleRemove}
        className="-mb-1 min-h-9 self-start rounded-lg bg-transparent px-2 text-[13px] font-bold text-red-dark hover:bg-red-tint"
      >
        Remove {noun}
      </button>
    </EditPopover>
  )
}
