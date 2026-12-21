import type { ElementTemplate } from '@/pages/Builder/types'
import { BAR_SAMPLES, DEFAULT_BARS } from '@/pages/Builder/components/elements/BarChartElement/const'

/** Bars are sized relative to the largest row. */
export const useBarChartElement = (element: ElementTemplate) => {
  const rows = BAR_SAMPLES[element.key] ?? DEFAULT_BARS
  const max = Math.max(...rows.map((row) => row.value), 1)

  const bars = rows.map((row) => ({
    label: row.label,
    value: row.value.toLocaleString('en-US'),
    width: `${Math.max(1, Math.round((row.value / max) * 100))}%`,
  }))

  return { bars }
}
