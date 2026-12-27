import { PLATFORM_LABELS } from '@/pages/Builder/const'
import { BUSINESS_TOTALS, FACEBOOK_AND_INSTAGRAM_REACH, GROUP_TOTALS, METRIC_CHANGES, STAGES, TOTALS } from '@/pages/Builder/sampleData/const'
import type { ElementData, GroupSample, MetricValues, Totals } from '@/pages/Builder/sampleData/types'
import type { GroupBy, Platform, ReportElement, StageGroup } from '@/pages/Builder/types'

const PLATFORMS: Platform[] = ['facebook', 'instagram', 'google_ads']

/** Stands in for the backend (MetricQueryService): returns the numbers for a split and the element's platforms. */

const divide = (a?: number, b?: number) => (a !== undefined && b ? a / b : undefined)

/** Ratios are calculated from the totals, never averaged. */
const toValues = ({ appSpend, payingUsers, volume, ...totals }: Totals): MetricValues => ({
  ...totals,
  cost_per_order: divide(totals.spend, totals.orders),
  roas: divide(totals.revenue, totals.spend),
  aov: divide(totals.revenue, totals.orders),
  cost_per_install: divide(appSpend, totals.installs),
  paying_users: payingUsers,
  volume,
})

const SUMMABLE = ['spend', 'orders', 'revenue', 'installs', 'appSpend', 'registrations', 'payingUsers', 'volume'] as const

/** The chosen platforms added together. Empty: all platforms. */
const getTotals = (platforms: Platform[]): Totals => {
  if (platforms.length === 0) return TOTALS.all
  const totals: Totals = {}
  for (const field of SUMMABLE) {
    totals[field] = platforms.reduce((sum, platform) => sum + (TOTALS[platform][field] ?? 0), 0)
  }
  totals.reach =
    platforms.includes('facebook') && platforms.includes('instagram')
      ? FACEBOOK_AND_INSTAGRAM_REACH
      : platforms.map((platform) => TOTALS[platform].reach).find((reach) => reach !== undefined)
  return totals
}

/** The chosen platforms' part of `value`. Missing when they don't have the number. */
const filterValue = (platforms: Platform[], field: keyof Totals, value?: number) => {
  const share = divide(getTotals(platforms)[field], TOTALS.all[field])
  return value === undefined || share === undefined ? undefined : Math.round(value * share)
}

const filterTotals = (platforms: Platform[], totals: Totals): Totals => ({
  spend: filterValue(platforms, 'spend', totals.spend),
  orders: filterValue(platforms, 'orders', totals.orders),
  revenue: filterValue(platforms, 'revenue', totals.revenue),
  reach: filterValue(platforms, 'reach', totals.reach),
  installs: filterValue(platforms, 'installs', totals.installs),
  appSpend: filterValue(platforms, 'appSpend', totals.appSpend),
})

const getPlatforms = (platforms: Platform[]): GroupSample[] =>
  PLATFORMS.filter((platform) => platforms.length === 0 || platforms.includes(platform)).map((platform) => ({
    label: PLATFORM_LABELS[platform],
    values: getTotalValues([platform]),
  }))

/** Facebook and Instagram are both Meta. */
const getChannels = (platforms: Platform[]): GroupSample[] => {
  const meta = platforms.filter((platform) => platform !== 'google_ads')
  const isAll = platforms.length === 0
  return [
    ...(isAll || meta.length > 0
      ? [{ label: 'Meta', values: { ...toValues(isAll ? TOTALS.meta : getTotals(meta)), volume: undefined } }]
      : []),
    ...(isAll || platforms.includes('google_ads') ? [{ label: 'Google Ads', values: getTotalValues(['google_ads']) }] : []),
  ]
}

/** Rates are calculated after the filter, from the stage before. */
const getStages = (group: StageGroup, platforms: Platform[]): GroupSample[] => {
  const volumes = STAGES[group].map(({ field, volume }) => filterValue(platforms, field, volume))
  return STAGES[group].map(({ label, change }, index) => {
    const share = divide(volumes[index], volumes[index - 1])
    return {
      label,
      values: {
        volume: volumes[index],
        step_rate: share && share * 100,
        drop_off: share && 100 - share * 100,
        change,
      },
    }
  })
}

const getModules = (platforms: Platform[]): GroupSample[] => {
  const { spend, orders = 0, installs = 0, appSpend } = getTotals(platforms)
  const purchases = getStages('stage', platforms).at(-1)?.values.volume ?? 0
  const ads = { spend, result: `${orders.toLocaleString('en-US')} orders`, cost_per_result: divide(spend, orders), change: 6.4 }
  return [
    { label: 'Campaigns', values: ads },
    { label: 'Demographics and geography', values: ads },
    { label: 'Funnel', values: { result: `${purchases.toLocaleString('en-US')} purchases`, change: 3.1 } },
    {
      label: 'App and subscriptions',
      values: {
        spend: appSpend,
        result: `${installs.toLocaleString('en-US')} installs`,
        cost_per_result: divide(appSpend, installs),
        change: 12,
      },
    },
  ]
}

/** Totals without a split. Volume only exists per funnel stage. */
export const getTotalValues = (platforms: Platform[]): MetricValues => ({ ...toValues(getTotals(platforms)), volume: undefined })

export const getGroupSamples = (groupBy: GroupBy, platforms: Platform[]): GroupSample[] => {
  if (groupBy === 'channel') return getChannels(platforms)
  if (groupBy === 'platform') return getPlatforms(platforms)
  if (groupBy === 'stage' || groupBy === 'ad_stage' || groupBy === 'app_stage') return getStages(groupBy, platforms)
  if (groupBy === 'module') return getModules(platforms)
  return GROUP_TOTALS[groupBy].map(({ label, totals }) => {
    const filtered = filterTotals(platforms, totals)
    return { label, values: toValues({ ...filtered, spend: filtered.spend ?? filtered.appSpend }) }
  })
}

/** The one place where an element gets its numbers. The backend's request per element replaces it. */
export const getElementData = ({ groupBy, platforms }: Pick<ReportElement, 'groupBy' | 'platforms'>): ElementData => ({
  totals: getTotalValues(platforms),
  groups: groupBy ? getGroupSamples(groupBy, platforms) : [],
  allGroupLabels: groupBy ? getGroupSamples(groupBy, []).map((group) => group.label) : [],
  changes: METRIC_CHANGES,
  businessTotals: BUSINESS_TOTALS,
})
