import type { Metric, TableData } from '@/pages/Builder/sampleData/types'
import type { MetricKey } from '@/pages/Builder/types'

/**
 * Sample numbers for KPI cards and tables. The backend will return these later;
 * nothing here is saved in the report. (Bar chart values are typed by hand, so they are in the report.)
 */

/** Sample values until the metric dictionary and MetricQueryService exist. */
export const METRICS: Record<MetricKey, Metric> = {
  orders: { en: 'Orders', ka: 'შეკვეთები', value: '1,000', change: 'up 6.4% vs Sep', formula: 'Sum of orders', direction: 'Higher is better' },
  revenue: { en: 'Revenue', ka: 'შემოსავალი', value: '85,000 GEL', change: 'up 4.1% vs Sep', formula: 'Sum of revenue', direction: 'Higher is better' },
  spend: { en: 'Spend', ka: 'ხარჯი', value: '12,400 GEL', change: 'down 1.9% vs Sep', formula: 'Sum of spend', direction: 'Neither' },
  cost_per_order: { en: 'Cost per order', ka: 'შეკვეთის ღირებულება', value: '12.40 GEL', change: 'down 8.0% vs Sep', formula: 'Spend ÷ orders', direction: 'Lower is better' },
  roas: { en: 'Return on ad spend', ka: 'ROAS', value: '6.85', change: 'up 6.1% vs Sep', formula: 'Revenue ÷ spend', direction: 'Higher is better' },
  aov: { en: 'Average order value', ka: 'საშუალო შეკვეთა', value: '85.00 GEL', change: 'down 2.2% vs Sep', formula: 'Revenue ÷ orders', direction: 'Higher is better' },
}

const L = 'left' as const
const R = 'right' as const

/** Sample tables per element key. */
export const TABLE_SAMPLES: Record<string, TableData> = {
  'overview.summary': {
    columns: [{ label: 'Module', align: L }, { label: 'Spend', align: R }, { label: 'Result', align: R }, { label: 'Change', align: R }],
    rows: [
      ['Campaigns', '12,400 GEL', '1,000 orders', '+6.4%'],
      ['Funnel', '—', '2,050 purchases', '+3.1%'],
      ['App and subscriptions', '3,200 GEL', '8,100 installs', '+12.0%'],
    ],
  },
  'campaigns.table': {
    columns: [{ label: 'Campaign', align: L }, { label: 'Spend', align: R }, { label: 'Orders', align: R }, { label: 'Cost per order', align: R }],
    rows: [
      ['EE_TBS_Sales_iPhone16_Prospecting', '4,300 GEL', '380', '11.32 GEL'],
      ['EE_TBS_Sales_Galaxy_Retargeting', '3,900 GEL', '340', '11.47 GEL'],
      ['EE_ALL_Awareness_Brand', '2,800 GEL', '150', '18.67 GEL'],
    ],
  },
  'demographics.detail': {
    columns: [{ label: 'Segment', align: L }, { label: 'Spend', align: R }, { label: 'Reach', align: R }, { label: 'Orders', align: R }],
    rows: [
      ['Women 25–34', '3,100 GEL', '84,000', '290'],
      ['Men 25–34', '2,900 GEL', '79,500', '260'],
      ['Women 35–44', '2,200 GEL', '61,200', '180'],
    ],
  },
  'funnel.stages': {
    columns: [{ label: 'Stage', align: L }, { label: 'Volume', align: R }, { label: 'Step rate', align: R }, { label: 'Change', align: R }],
    rows: [
      ['View item', '48,200', '—', '+2.0%'],
      ['Add to cart', '18,300', '38.0%', '+1.4%'],
      ['Checkout', '5,800', '31.7%', '−0.8%'],
      ['Purchase', '2,050', '35.3%', '+3.1%'],
    ],
  },
  'app.campaigns': {
    columns: [{ label: 'Campaign', align: L }, { label: 'Spend', align: R }, { label: 'Installs', align: R }, { label: 'Cost per install', align: R }],
    rows: [
      ['EE_APP_Installs_iOS', '1,700 GEL', '3,100', '0.55 GEL'],
      ['EE_APP_Installs_Android', '1,500 GEL', '5,000', '0.30 GEL'],
    ],
  },
}

export const DEFAULT_TABLE: TableData = {
  columns: [{ label: 'Name', align: L }, { label: 'Value', align: R }],
  rows: [['Sample row', '0']],
}
