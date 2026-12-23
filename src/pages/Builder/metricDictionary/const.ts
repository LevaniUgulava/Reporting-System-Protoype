import type { DataSource, GoodDirection, MetricFamily, MetricFormat, MetricRow, MetricSourceRow } from '@/pages/Builder/metricDictionary/types'
import type { MetricKey } from '@/pages/Builder/types'

/** Sample `metrics` table: one row per version. Old versions are never changed. */
export const METRIC_ROWS: MetricRow[] = [
  { key: 'orders', version: 1, isCurrent: false, nameEn: 'Orders', nameKa: 'შეკვეთები', description: 'Orders the ad platforms credit to the ads.', formula: 'sum(purchase)', attribution: '7-day click', type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'orders', version: 2, isCurrent: true, nameEn: 'Orders', nameKa: 'შეკვეთები', description: 'Orders the ad platforms credit to the ads.', formula: 'sum(purchase)', attribution: '7-day click, 1-day view', type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-06-03' },
  { key: 'revenue', version: 1, isCurrent: true, nameEn: 'Revenue', nameKa: 'შემოსავალი', description: 'Value of the orders the ad platforms credit to the ads.', formula: 'sum(purchase_value)', attribution: '7-day click, 1-day view', type: 'verified', summable: true, format: 'currency', goodDirection: 'higher', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'spend', version: 1, isCurrent: false, nameEn: 'Spend', nameKa: 'ხარჯი', description: 'How much was spent on ads.', formula: 'sum(spend)', attribution: null, type: 'verified', summable: true, format: 'currency', goodDirection: 'neither', family: 'delivery', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'spend', version: 2, isCurrent: true, nameEn: 'Spend', nameKa: 'ხარჯი', description: 'How much was spent on ads.', formula: 'sum(spend)', attribution: null, type: 'verified', summable: true, format: 'currency', goodDirection: 'neither', family: 'delivery', changedBy: 'Data owner', changedAt: '2026-03-18' },
  { key: 'cost_per_order', version: 1, isCurrent: false, nameEn: 'Cost per purchase', nameKa: 'შეკვეთის ღირებულება', description: 'Ad spend per purchase.', formula: 'spend ÷ orders', attribution: '7-day click', type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'cost_per_order', version: 2, isCurrent: false, nameEn: 'Cost per order', nameKa: 'შეკვეთის ღირებულება', description: 'Ad spend per order.', formula: 'spend ÷ orders', attribution: '7-day click', type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-02-09' },
  { key: 'cost_per_order', version: 3, isCurrent: false, nameEn: 'Cost per order', nameKa: 'შეკვეთის ღირებულება', description: 'Ad spend per order.', formula: 'spend ÷ orders', attribution: '7-day click', type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-04-21' },
  { key: 'cost_per_order', version: 4, isCurrent: true, nameEn: 'Cost per order', nameKa: 'შეკვეთის ღირებულება', description: 'How much ad spend it took to get one order.', formula: 'spend ÷ orders', attribution: '7-day click, 1-day view', type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-06-03' },
  { key: 'roas', version: 1, isCurrent: true, nameEn: 'Return on ad spend', nameKa: 'ROAS', description: 'Revenue for every 1 GEL spent on ads.', formula: 'revenue ÷ spend', attribution: '7-day click, 1-day view', type: 'verified', summable: false, format: 'number', goodDirection: 'higher', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'aov', version: 1, isCurrent: true, nameEn: 'Average order value', nameKa: 'საშუალო შეკვეთა', description: 'How much one order is worth on average.', formula: 'revenue ÷ orders', attribution: '7-day click, 1-day view', type: 'verified', summable: false, format: 'currency', goodDirection: 'higher', family: 'ecommerce', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'reach', version: 1, isCurrent: true, nameEn: 'Reach', nameKa: 'დაფარვა', description: 'How many different people saw the ads, as the platform estimates it.', formula: 'reach, from the platform', attribution: null, type: 'directional', summable: false, format: 'number', goodDirection: 'higher', family: 'delivery', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'installs', version: 1, isCurrent: true, nameEn: 'Installs', nameKa: 'ინსტალაციები', description: 'App installs the ad platforms credit to the ads.', formula: 'sum(install)', attribution: '7-day click, 1-day view', type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'app', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'cost_per_install', version: 1, isCurrent: true, nameEn: 'Cost per install', nameKa: 'ინსტალაციის ღირებულება', description: 'How much app campaign spend it took to get one install.', formula: 'spend ÷ installs', attribution: '7-day click, 1-day view', type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'app', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'registrations', version: 1, isCurrent: true, nameEn: 'Registrations', nameKa: 'რეგისტრაციები', description: 'People who registered in the app.', formula: 'sum(sign_up)', attribution: null, type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'app', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'paying_users', version: 1, isCurrent: true, nameEn: 'Paying users', nameKa: 'გადამხდელი მომხმარებლები', description: 'People who placed their first order in the app.', formula: 'sum(first_order)', attribution: null, type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'app', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'volume', version: 1, isCurrent: true, nameEn: 'Volume', nameKa: 'მოცულობა', description: 'How many times people reached the stage.', formula: 'sum of the stage event', attribution: null, type: 'verified', summable: true, format: 'number', goodDirection: 'higher', family: 'traffic', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'step_rate', version: 1, isCurrent: true, nameEn: 'Step rate', nameKa: 'გადასვლის მაჩვენებელი', description: 'Share of the previous stage that continued to this one.', formula: 'stage ÷ previous stage', attribution: null, type: 'verified', summable: false, format: 'percent', goodDirection: 'higher', family: 'traffic', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'drop_off', version: 1, isCurrent: true, nameEn: 'Drop-off', nameKa: 'დანაკარგი', description: 'Share of the previous stage that did not continue.', formula: '100% − step rate', attribution: null, type: 'verified', summable: false, format: 'percent', goodDirection: 'lower', family: 'traffic', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'result', version: 1, isCurrent: true, nameEn: 'Result', nameKa: 'შედეგი', description: 'The main result of the module.', formula: 'the result metric of the module', attribution: null, type: 'verified', summable: false, format: 'number', goodDirection: 'higher', family: 'result', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'cost_per_result', version: 1, isCurrent: true, nameEn: 'Cost per result', nameKa: 'შედეგის ღირებულება', description: 'How much ad spend it took to get one result.', formula: 'spend ÷ result', attribution: null, type: 'verified', summable: false, format: 'currency', goodDirection: 'lower', family: 'result', changedBy: 'Data owner', changedAt: '2026-01-12' },
  { key: 'change', version: 1, isCurrent: true, nameEn: 'Change', nameKa: 'ცვლილება', description: 'Change against the compared period.', formula: '(period − compared) ÷ compared', attribution: null, type: 'verified', summable: false, format: 'percent', goodDirection: 'higher', family: 'result', changedBy: 'Data owner', changedAt: '2026-01-12' },
]

/** Sample `metric_sources` table: every metric version has its own rows. */
export const METRIC_SOURCE_ROWS: MetricSourceRow[] = [
  { metricKey: 'orders', metricVersion: 1, source: 'meta' },
  { metricKey: 'orders', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'orders', metricVersion: 2, source: 'meta' },
  { metricKey: 'orders', metricVersion: 2, source: 'google_ads' },
  { metricKey: 'revenue', metricVersion: 1, source: 'meta' },
  { metricKey: 'revenue', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'spend', metricVersion: 1, source: 'meta' },
  { metricKey: 'spend', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'spend', metricVersion: 2, source: 'meta' },
  { metricKey: 'spend', metricVersion: 2, source: 'google_ads' },
  { metricKey: 'spend', metricVersion: 2, source: 'dv360' },
  { metricKey: 'spend', metricVersion: 2, source: 'sa360' },
  { metricKey: 'cost_per_order', metricVersion: 1, source: 'meta' },
  { metricKey: 'cost_per_order', metricVersion: 2, source: 'meta' },
  { metricKey: 'cost_per_order', metricVersion: 3, source: 'meta' },
  { metricKey: 'cost_per_order', metricVersion: 3, source: 'google_ads' },
  { metricKey: 'cost_per_order', metricVersion: 4, source: 'meta' },
  { metricKey: 'cost_per_order', metricVersion: 4, source: 'google_ads' },
  { metricKey: 'roas', metricVersion: 1, source: 'meta' },
  { metricKey: 'roas', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'aov', metricVersion: 1, source: 'meta' },
  { metricKey: 'aov', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'reach', metricVersion: 1, source: 'meta' },
  { metricKey: 'reach', metricVersion: 1, source: 'dv360' },
  { metricKey: 'installs', metricVersion: 1, source: 'meta' },
  { metricKey: 'installs', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'cost_per_install', metricVersion: 1, source: 'meta' },
  { metricKey: 'cost_per_install', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'registrations', metricVersion: 1, source: 'ga4' },
  { metricKey: 'paying_users', metricVersion: 1, source: 'ga4' },
  { metricKey: 'volume', metricVersion: 1, source: 'meta' },
  { metricKey: 'volume', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'volume', metricVersion: 1, source: 'ga4' },
  { metricKey: 'step_rate', metricVersion: 1, source: 'ga4' },
  { metricKey: 'drop_off', metricVersion: 1, source: 'ga4' },
  { metricKey: 'result', metricVersion: 1, source: 'meta' },
  { metricKey: 'result', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'result', metricVersion: 1, source: 'ga4' },
  { metricKey: 'cost_per_result', metricVersion: 1, source: 'meta' },
  { metricKey: 'cost_per_result', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'change', metricVersion: 1, source: 'meta' },
  { metricKey: 'change', metricVersion: 1, source: 'google_ads' },
  { metricKey: 'change', metricVersion: 1, source: 'ga4' },
]

/** The current version of every metric. */
export const METRICS = Object.fromEntries(
  METRIC_ROWS.filter((row) => row.isCurrent).map((row) => [row.key, row]),
) as Record<MetricKey, MetricRow>

export const SOURCE_LABELS: Record<DataSource, string> = {
  meta: 'Meta',
  google_ads: 'Google Ads',
  dv360: 'DV360',
  sa360: 'SA360',
  ga4: 'GA4',
  client_file: 'Client file',
  crm: 'CRM',
}

export const FORMAT_LABELS: Record<MetricFormat, string> = { number: 'Number', currency: 'Currency', percent: 'Percent' }

export const GOOD_DIRECTION_LABELS: Record<GoodDirection, string> = {
  higher: 'Higher is better',
  lower: 'Lower is better',
  neither: 'Neither',
}

export const FAMILY_LABELS: Record<MetricFamily, string> = {
  delivery: 'Delivery',
  attention: 'Attention',
  traffic: 'Traffic',
  result: 'Result',
  ecommerce: 'Ecommerce',
  lead_gen: 'Lead gen',
  app: 'App',
  organic: 'Organic',
  business: 'Business',
}
