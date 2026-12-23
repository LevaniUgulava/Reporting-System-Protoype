import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { FIELD_INPUT, FIELD_LABEL } from '@/pages/Builder/components/elements/EditPopover/const'
import type { MetricSelectProps } from '@/pages/Builder/components/elements/MetricSelect/types'
import { useMetricSelect } from '@/pages/Builder/components/elements/MetricSelect/useMetricSelect'

/** Metric field of an edit popover. */
export const MetricSelect = (props: MetricSelectProps) => {
  const { options, handleChange } = useMetricSelect(props)

  return (
    <label className={FIELD_LABEL}>
      Metric
      <NativeSelect value={props.value ?? ''} onChange={handleChange} className={FIELD_INPUT}>
        {options.map((option) => (
          <NativeSelectOption key={option.id} value={option.id} disabled={option.disabled}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </label>
  )
}
