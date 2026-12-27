import type { GroupBy, MetricKey } from '@/pages/Builder/types'

/** The bars when there is no split: each metric from the ads, next to the business total. */
export const ADS_AND_TOTAL = [
  { key: 'ads', name: 'From our ads', color: 'var(--color-chart-2)' },
  { key: 'total', name: 'Business total', color: 'var(--color-chart-1)' },
]

/** With a split, the metrics share one scale, so only amounts of money can be compared. */
export const MONEY_METRICS: MetricKey[] = ['planned_spend', 'spend', 'revenue', 'deal_value']

export const COMPARISON_SPLITS: GroupBy[] = ['channel', 'platform', 'campaign']
