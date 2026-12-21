import type { TableData } from '@/pages/Builder/components/elements/TableElement/types'

export const TABLE_CELL = 'border-b border-gray-150 px-2.5 py-[9px] group-last:border-b-0'
export const TABLE_HEAD =
  'border-b border-gray-150 bg-gray-50 px-2.5 py-[9px] text-xs font-bold tracking-[0.04em] text-gray-600 uppercase'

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
