import type { GroupSample, Metric, MetricOption } from '@/pages/Builder/sampleData/types'
import type { GroupBy, MetricKey } from '@/pages/Builder/types'

/**
 * Sample numbers for KPI cards, bar charts and tables. The backend will return these later;
 * nothing here is saved in the report.
 */

/** Sample values until the metric dictionary and MetricQueryService exist. An empty value: the metric has no total, only values per group. */
export const METRICS: Record<MetricKey, Metric> = {
  orders: { en: 'Orders', ka: 'შეკვეთები', value: '1,000', change: 'up 6.4% vs Sep', formula: 'Sum of orders', direction: 'Higher is better', format: 'number' },
  revenue: { en: 'Revenue', ka: 'შემოსავალი', value: '85,000 GEL', change: 'up 4.1% vs Sep', formula: 'Sum of revenue', direction: 'Higher is better', format: 'currency' },
  spend: { en: 'Spend', ka: 'ხარჯი', value: '12,400 GEL', change: 'down 1.9% vs Sep', formula: 'Sum of spend', direction: 'Neither', format: 'currency' },
  cost_per_order: { en: 'Cost per order', ka: 'შეკვეთის ღირებულება', value: '12.40 GEL', change: 'down 8.0% vs Sep', formula: 'Spend ÷ orders', direction: 'Lower is better', format: 'currency' },
  roas: { en: 'Return on ad spend', ka: 'ROAS', value: '6.85', change: 'up 6.1% vs Sep', formula: 'Revenue ÷ spend', direction: 'Higher is better', format: 'ratio' },
  aov: { en: 'Average order value', ka: 'საშუალო შეკვეთა', value: '85.00 GEL', change: 'down 2.2% vs Sep', formula: 'Revenue ÷ orders', direction: 'Higher is better', format: 'currency' },
  reach: { en: 'Reach', ka: 'დაფარვა', value: '225,000', change: 'up 3.2% vs Sep', formula: 'Unique people, from the platform', direction: 'Higher is better', format: 'number' },
  installs: { en: 'Installs', ka: 'ინსტალაციები', value: '8,100', change: 'up 12.0% vs Sep', formula: 'Sum of installs', direction: 'Higher is better', format: 'number' },
  cost_per_install: { en: 'Cost per install', ka: 'ინსტალაციის ღირებულება', value: '0.40 GEL', change: 'down 5.0% vs Sep', formula: 'Spend ÷ installs', direction: 'Lower is better', format: 'currency' },
  volume: { en: 'Volume', ka: 'მოცულობა', value: '', change: '', formula: 'People who reached the stage', direction: 'Higher is better', format: 'number' },
  step_rate: { en: 'Step rate', ka: 'გადასვლის მაჩვენებელი', value: '', change: '', formula: 'Stage ÷ previous stage', direction: 'Higher is better', format: 'percent' },
  drop_off: { en: 'Drop-off', ka: 'დანაკარგი', value: '', change: '', formula: '100% − step rate', direction: 'Lower is better', format: 'percent' },
  result: { en: 'Result', ka: 'შედეგი', value: '', change: '', formula: 'The main result of the module', direction: 'Higher is better', format: 'number' },
  cost_per_result: { en: 'Cost per result', ka: 'შედეგის ღირებულება', value: '', change: '', formula: 'Spend ÷ result', direction: 'Lower is better', format: 'currency' },
  change: { en: 'Change', ka: 'ცვლილება', value: '', change: '', formula: 'Against the compared period', direction: 'Higher is better', format: 'change' },
}

/** Metrics to choose from in the edit popovers. */
export const METRIC_OPTIONS: MetricOption[] = [
  ...Object.entries(METRICS).map(([id, metric]) => ({ id, label: metric.en })),
  { id: 'qualified_leads', label: 'Qualified leads (no CRM connected)', disabled: true },
]

type Totals = Partial<Record<'spend' | 'orders' | 'revenue' | 'reach' | 'installs', number>>

const divide = (a?: number, b?: number) => (a !== undefined && b ? a / b : undefined)

/** Ratios are calculated from the totals, as the backend will do. */
const group = (label: string, totals: Totals): GroupSample => ({
  label,
  values: {
    ...totals,
    cost_per_order: divide(totals.spend, totals.orders),
    roas: divide(totals.revenue, totals.spend),
    aov: divide(totals.revenue, totals.orders),
    cost_per_install: divide(totals.spend, totals.installs),
  },
})

/** Sample values split by each grouping. Not every metric exists for every split (e.g. no reach per month). */
export const GROUP_SAMPLES: Record<GroupBy, GroupSample[]> = {
  month: [
    group('July', { spend: 11200, orders: 860, revenue: 72300 }),
    group('August', { spend: 11900, orders: 905, revenue: 77800 }),
    group('September', { spend: 12640, orders: 940, revenue: 81650 }),
    group('October', { spend: 12400, orders: 1000, revenue: 85000 }),
  ],
  channel: [
    group('Meta', { spend: 7200, orders: 590, revenue: 50100 }),
    group('Google Ads', { spend: 4100, orders: 350, revenue: 29900 }),
    group('TikTok', { spend: 1100, orders: 60, revenue: 5000 }),
  ],
  campaign: [
    group('iPhone16 Prospecting', { spend: 4300, orders: 380, revenue: 34200 }),
    group('Galaxy Retargeting', { spend: 3900, orders: 340, revenue: 30600 }),
    group('Awareness Brand', { spend: 2800, orders: 150, revenue: 10200 }),
    group('Accessories Sale', { spend: 900, orders: 90, revenue: 7000 }),
    group('Store Traffic', { spend: 500, orders: 40, revenue: 3000 }),
  ],
  region: [
    group('Tbilisi', { spend: 6200, orders: 520, revenue: 45000 }),
    group('Batumi', { spend: 1900, orders: 150, revenue: 12400 }),
    group('Kutaisi', { spend: 1100, orders: 80, revenue: 6600 }),
    group('Rustavi', { spend: 640, orders: 45, revenue: 3700 }),
  ],
  segment: [
    group('Women 25–34', { spend: 3100, reach: 84000, orders: 290 }),
    group('Men 25–34', { spend: 2900, reach: 79500, orders: 260 }),
    group('Women 35–44', { spend: 2200, reach: 61200, orders: 180 }),
    group('Men 35–44', { spend: 1900, reach: 58300, orders: 150 }),
  ],
  app_campaign: [
    group('EE_APP_Installs_iOS', { spend: 1700, installs: 3100, reach: 140000 }),
    group('EE_APP_Installs_Android', { spend: 1500, installs: 5000, reach: 190000 }),
  ],
  stage: [
    { label: 'View item', values: { volume: 48200, change: 2 } },
    { label: 'Add to cart', values: { volume: 18300, step_rate: 38, drop_off: 62, change: 1.4 } },
    { label: 'Checkout', values: { volume: 5800, step_rate: 31.7, drop_off: 68.3, change: -0.8 } },
    { label: 'Purchase', values: { volume: 2050, step_rate: 35.3, drop_off: 64.7, change: 3.1 } },
  ],
  module: [
    { label: 'Campaigns', values: { spend: 12400, result: '1,000 orders', cost_per_result: 12.4, change: 6.4 } },
    { label: 'Demographics and geography', values: { spend: 12400, result: '1,000 orders', cost_per_result: 12.4, change: 6.4 } },
    { label: 'Funnel', values: { result: '2,050 purchases', change: 3.1 } },
    { label: 'App and subscriptions', values: { spend: 3200, result: '8,100 installs', cost_per_result: 3200 / 8100, change: 12 } },
  ],
}
