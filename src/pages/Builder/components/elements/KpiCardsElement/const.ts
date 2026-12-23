import type { MetricOption } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import { METRICS } from '@/pages/Builder/sampleData/const'
import type { MetricKey } from '@/pages/Builder/types'

/** Metrics allowed in KPI cards, in the order new cards pick them. */
export const KPI_METRIC_ORDER: MetricKey[] = ['orders', 'revenue', 'spend', 'cost_per_order', 'roas', 'aov']

export const KPI_METRIC_OPTIONS: MetricOption[] = [
  ...KPI_METRIC_ORDER.map((id) => ({ id, label: METRICS[id].en })),
  { id: 'qualified_leads', label: 'Qualified leads (no CRM connected)', disabled: true },
]

export const NO_CHANGES_MESSAGE = 'Click a card to edit it, drag it to move it.'
