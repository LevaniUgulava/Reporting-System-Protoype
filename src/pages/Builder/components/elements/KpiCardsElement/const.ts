import type { KpiCard, Metric, MetricId, MetricOption } from '@/pages/Builder/components/elements/KpiCardsElement/types'

/** Sample values until the metric dictionary and MetricQueryService exist. */
export const METRICS: Record<MetricId, Metric> = {
  orders: { en: 'Orders', ka: 'შეკვეთები', value: '1,000', change: 'up 6.4% vs Sep', formula: 'Sum of orders', direction: 'Higher is better' },
  revenue: { en: 'Revenue', ka: 'შემოსავალი', value: '85,000 GEL', change: 'up 4.1% vs Sep', formula: 'Sum of revenue', direction: 'Higher is better' },
  spend: { en: 'Spend', ka: 'ხარჯი', value: '12,400 GEL', change: 'down 1.9% vs Sep', formula: 'Sum of spend', direction: 'Neither' },
  cost_per_order: { en: 'Cost per order', ka: 'შეკვეთის ღირებულება', value: '12.40 GEL', change: 'down 8.0% vs Sep', formula: 'Spend ÷ orders', direction: 'Lower is better' },
  roas: { en: 'Return on ad spend', ka: 'ROAS', value: '6.85', change: 'up 6.1% vs Sep', formula: 'Revenue ÷ spend', direction: 'Higher is better' },
  aov: { en: 'Average order value', ka: 'საშუალო შეკვეთა', value: '85.00 GEL', change: 'down 2.2% vs Sep', formula: 'Revenue ÷ orders', direction: 'Higher is better' },
}

/** Metrics allowed in KPI cards, in the order new cards pick them. */
export const KPI_METRIC_ORDER: MetricId[] = ['orders', 'revenue', 'spend', 'cost_per_order', 'roas', 'aov']

export const KPI_METRIC_OPTIONS: MetricOption[] = [
  ...KPI_METRIC_ORDER.map((id) => ({ id, label: METRICS[id].en })),
  { id: 'qualified_leads', label: 'Qualified leads (no CRM connected)', disabled: true },
]

const card = (id: number, metric: MetricId): KpiCard => ({ id, metric, en: METRICS[metric].en, ka: METRICS[metric].ka })

/** Default cards per element key (the module template's default metrics). */
export const KPI_SAMPLES: Record<string, KpiCard[]> = {
  'overview.kpis': [card(1, 'orders'), card(2, 'revenue'), card(3, 'spend'), card(4, 'cost_per_order')],
  'campaigns.kpis': [card(1, 'spend'), card(2, 'orders'), card(3, 'cost_per_order'), card(4, 'roas')],
}

export const DEFAULT_KPI_CARDS: KpiCard[] = [card(1, 'orders'), card(2, 'spend')]

export const NO_CHANGES_MESSAGE = 'Click a card to edit it, drag it to move it.'
