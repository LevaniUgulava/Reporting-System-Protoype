import { useState, type MouseEvent } from 'react'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { getGroups } from '@/pages/Builder/components/elements/utils'
import type { GroupBy } from '@/pages/Builder/types'

/** The table's rows: how they are split (⋮ popover), and which groups are shown (Add row popover, × on a row). */
export const useTableRows = ({ element, onChange }: ElementProps) => {
  const { groupBy, hiddenRows, details, platforms } = element
  const [popover, setPopover] = useState<{ kind: 'split' | 'addRow'; anchor: HTMLElement } | null>(null)

  const toggle =
    (kind: 'split' | 'addRow') =>
    ({ currentTarget }: MouseEvent<HTMLButtonElement>) =>
      setPopover(popover?.kind === kind ? null : { kind, anchor: currentTarget })

  /** Sorted by the first column. */
  const groups = groupBy ? getGroups(groupBy, platforms, details.at(0)?.metricKey) : []

  return {
    visibleGroups: groups.filter((group) => !hiddenRows.includes(group.label)),
    /** Groups that can be added as a row. */
    addableRows: groups.map((group) => group.label).filter((label) => hiddenRows.includes(label)),
    popover,
    toggleSplit: toggle('split'),
    toggleAddRow: toggle('addRow'),
    closePopover: () => setPopover(null),
    /** Another split has other groups, so it starts with all of them. */
    changeGroupBy: (next: GroupBy) => onChange?.({ ...element, groupBy: next, hiddenRows: [] }),
    addRow: (label: string) => {
      onChange?.({ ...element, hiddenRows: hiddenRows.filter((row) => row !== label) })
      setPopover(null)
    },
    removeRow: (label: string) => onChange?.({ ...element, hiddenRows: [...hiddenRows, label] }),
  }
}
