import { METRICS } from '@/pages/Builder/metricDictionary/const'
import type { MetricOption, StageSample, Totals } from '@/pages/Builder/sampleData/types'
import type { GroupBy, MetricKey, Platform, StageGroup } from '@/pages/Builder/types'

/**
 * Sample numbers for KPI cards, bar charts and tables. The backend will return these later;
 * nothing here is saved in the report.
 */

/**
 * Totals per platform. Meta is more than Facebook + Instagram: ads also run in
 * other Meta placements. Reach counts people, so it is never added up, and Google Ads doesn't have it.
 */
export const TOTALS: Record<'all' | 'meta' | Platform, Totals> = {
  all: { spend: 12400, orders: 1000, revenue: 85000, reach: 225000, installs: 8100, appSpend: 3200, registrations: 4900, payingUsers: 1650, volume: 48200 },
  meta: { spend: 7900, orders: 620, revenue: 52700, reach: 225000, installs: 4600, appSpend: 1900, registrations: 2780, payingUsers: 935, volume: 29900 },
  facebook: { spend: 4300, orders: 330, revenue: 28000, reach: 140000, installs: 2150, appSpend: 950, registrations: 1290, payingUsers: 430, volume: 16400 },
  instagram: { spend: 3400, orders: 280, revenue: 23900, reach: 118000, installs: 2400, appSpend: 920, registrations: 1460, payingUsers: 490, volume: 13100 },
  google_ads: { spend: 4500, orders: 380, revenue: 32300, installs: 3500, appSpend: 1300, registrations: 2120, payingUsers: 715, volume: 18300 },
}

/** People reached on Facebook or Instagram: less than the two added, because some people use both. */
export const FACEBOOK_AND_INSTAGRAM_REACH = 222000

/** Change against September. The same for every platform in the sample. */
export const METRIC_CHANGES: Partial<Record<MetricKey, string>> = {
  orders: 'up 6.4% vs Sep',
  revenue: 'up 4.1% vs Sep',
  spend: 'down 1.9% vs Sep',
  cost_per_order: 'down 8.0% vs Sep',
  roas: 'up 6.1% vs Sep',
  aov: 'down 2.2% vs Sep',
  reach: 'up 3.2% vs Sep',
  installs: 'up 12.0% vs Sep',
  cost_per_install: 'down 5.0% vs Sep',
  registrations: 'up 9.3% vs Sep',
  paying_users: 'up 7.1% vs Sep',
}

/** Metrics to choose from in the edit popovers. */
export const METRIC_OPTIONS: MetricOption[] = [
  ...Object.values(METRICS).map((metric) => ({ id: metric.key, label: metric.nameEn })),
  { id: 'qualified_leads', label: 'Qualified leads (no CRM connected)', disabled: true },
]

/** Unfiltered numbers per group. Not every metric exists for every split (e.g. no reach per month). */
export const GROUP_TOTALS: Record<Exclude<GroupBy, 'channel' | 'platform' | StageGroup | 'module'>, { label: string; totals: Totals }[]> = {
  month: [
    { label: 'Nov', totals: { spend: 10900, orders: 790, revenue: 66000, installs: 2700 } },
    { label: 'Dec', totals: { spend: 13800, orders: 1120, revenue: 97500, installs: 3300 } },
    { label: 'Jan', totals: { spend: 9800, orders: 700, revenue: 58200, installs: 2550 } },
    { label: 'Feb', totals: { spend: 9900, orders: 730, revenue: 61000, installs: 2400 } },
    { label: 'Mar', totals: { spend: 10400, orders: 770, revenue: 64900, installs: 2100 } },
    { label: 'Apr', totals: { spend: 10700, orders: 800, revenue: 67300, installs: 2250 } },
    { label: 'May', totals: { spend: 10900, orders: 815, revenue: 68600, installs: 4200 } },
    { label: 'Jun', totals: { spend: 11000, orders: 840, revenue: 70500, installs: 5100 } },
    { label: 'Jul', totals: { spend: 11200, orders: 860, revenue: 72300, installs: 6150 } },
    { label: 'Aug', totals: { spend: 11900, orders: 905, revenue: 77800, installs: 6450 } },
    { label: 'Sep', totals: { spend: 12640, orders: 940, revenue: 81650, installs: 7230 } },
    { label: 'Oct', totals: { spend: 12400, orders: 1000, revenue: 85000, installs: 8100 } },
  ],
  campaign: [
    { label: 'iPhone16 Prospecting', totals: { spend: 4300, orders: 380, revenue: 34200 } },
    { label: 'Galaxy Retargeting', totals: { spend: 3900, orders: 340, revenue: 30600 } },
    { label: 'Awareness Brand', totals: { spend: 2800, orders: 150, revenue: 10200 } },
    { label: 'Accessories Sale', totals: { spend: 900, orders: 90, revenue: 7000 } },
    { label: 'Store Traffic', totals: { spend: 500, orders: 40, revenue: 3000 } },
  ],
  region: [
    { label: 'Tbilisi', totals: { spend: 6200, orders: 520, revenue: 45000 } },
    { label: 'Batumi', totals: { spend: 1900, orders: 150, revenue: 12400 } },
    { label: 'Kutaisi', totals: { spend: 1100, orders: 80, revenue: 6600 } },
    { label: 'Rustavi', totals: { spend: 640, orders: 45, revenue: 3700 } },
  ],
  segment: [
    { label: 'Women 25–34', totals: { spend: 3100, reach: 84000, orders: 290 } },
    { label: 'Men 25–34', totals: { spend: 2900, reach: 79500, orders: 260 } },
    { label: 'Women 35–44', totals: { spend: 2200, reach: 61200, orders: 180 } },
    { label: 'Men 35–44', totals: { spend: 1900, reach: 58300, orders: 150 } },
  ],
  app_campaign: [
    { label: 'EE_APP_Installs_iOS', totals: { appSpend: 1700, installs: 3100, reach: 140000 } },
    { label: 'EE_APP_Installs_Android', totals: { appSpend: 1500, installs: 5000, reach: 190000 } },
  ],
}

/** The stages of each funnel, first to last. */
export const STAGES: Record<StageGroup, StageSample[]> = {
  stage: [
    { label: 'View item', volume: 48200, change: 2, field: 'volume' },
    { label: 'Add to cart', volume: 18300, change: 1.4, field: 'volume' },
    { label: 'Checkout', volume: 5800, change: -0.8, field: 'volume' },
    { label: 'Purchase', volume: 2050, change: 3.1, field: 'volume' },
  ],
  ad_stage: [
    { label: 'Impressions', volume: 1240000, change: 4.2, field: 'spend' },
    { label: 'Clicks', volume: 31000, change: 2.7, field: 'spend' },
    { label: 'Landing views', volume: 22400, change: 1.9, field: 'spend' },
    { label: 'Results', volume: 1000, change: 6.4, field: 'orders' },
  ],
  app_stage: [
    { label: 'Install', volume: 8100, change: 12, field: 'installs' },
    { label: 'Registration', volume: 4900, change: 9.3, field: 'registrations' },
    { label: 'First order', volume: 1650, change: 7.1, field: 'payingUsers' },
    { label: 'Repeat order', volume: 620, change: 5.5, field: 'payingUsers' },
  ],
}
