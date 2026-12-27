import type { ChangeEvent } from 'react'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import type { GroupBySelectProps } from '@/pages/Builder/components/elements/GroupBySelect/types'
import type { GroupBy } from '@/pages/Builder/types'

const isGroupBy = (value: string): value is GroupBy => value in GROUP_BY_LABELS

export const useGroupBySelect = ({ options, onClear, onChange }: GroupBySelectProps) => ({
  options: (options ?? Object.keys(GROUP_BY_LABELS).filter(isGroupBy)).map((key) => ({ key, label: GROUP_BY_LABELS[key] })),
  handleChange: ({ target }: ChangeEvent<HTMLSelectElement>) => {
    if (isGroupBy(target.value)) onChange(target.value)
    else onClear?.()
  },
})
