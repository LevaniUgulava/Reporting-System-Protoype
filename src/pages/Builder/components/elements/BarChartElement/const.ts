import type { BarRow } from '@/pages/Builder/components/elements/BarChartElement/types'

/** Sample rows per element key. */
export const BAR_SAMPLES: Record<string, BarRow[]> = {
  'campaigns.concentration': [
    { label: 'iPhone16 Prospecting', value: 4300 },
    { label: 'Galaxy Retargeting', value: 3900 },
    { label: 'Awareness Brand', value: 2800 },
    { label: 'Other campaigns', value: 1400 },
  ],
  'demographics.regions': [
    { label: 'Tbilisi', value: 6200 },
    { label: 'Batumi', value: 1900 },
    { label: 'Kutaisi', value: 1100 },
    { label: 'Rustavi', value: 640 },
  ],
}

export const DEFAULT_BARS: BarRow[] = [
  { label: 'Item A', value: 100 },
  { label: 'Item B', value: 60 },
]
