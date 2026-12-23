import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { FIELD_INPUT } from '@/pages/Builder/components/elements/EditPopover/const'
import type { MetricInfoProps } from '@/pages/Builder/components/elements/MetricInfo/types'
import { useMetricInfo } from '@/pages/Builder/components/elements/MetricInfo/useMetricInfo'

/** Read-only definition of a metric from the dictionary, with its older versions. */
export const MetricInfo = (props: MetricInfoProps) => {
  const { version, versions, description, fields, handleVersionChange } = useMetricInfo(props)

  return (
    <details className="text-[13px] text-ink">
      <summary className="min-h-7 cursor-pointer font-bold">About this metric · v{version}</summary>
      <div className="flex flex-col gap-2 pt-1.5 [&>[data-slot=native-select-wrapper]]:w-full">
        <NativeSelect aria-label="Metric version" value={version} onChange={handleVersionChange} className={FIELD_INPUT}>
          {versions.map((option) => (
            <NativeSelectOption key={option.version} value={option.version}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <p className="m-0">{description}</p>
        <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
          {fields.map((field) => (
            <div key={field.label} className="contents">
              <dt className="text-gray-600">{field.label}</dt>
              <dd className="m-0 wrap-anywhere">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  )
}
