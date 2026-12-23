import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { FIELD_INPUT, FIELD_LABEL } from '@/pages/Builder/components/elements/EditPopover/const'
import type { GroupBySelectProps } from '@/pages/Builder/components/elements/GroupBySelect/types'
import { useGroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/useGroupBySelect'

/** "Split by" field of an edit popover. */
export const GroupBySelect = (props: GroupBySelectProps) => {
  const { options, handleChange } = useGroupBySelect(props)

  return (
    <label className={FIELD_LABEL}>
      Split by
      <NativeSelect value={props.value ?? ''} onChange={handleChange} className={FIELD_INPUT}>
        {options.map((option) => (
          <NativeSelectOption key={option.key} value={option.key}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </label>
  )
}
