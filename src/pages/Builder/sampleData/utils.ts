import { PLATFORM_LABELS } from '@/pages/Builder/const'
import { BUSINESS_TOTALS, FACEBOOK_AND_INSTAGRAM_REACH, GROUP_TOTALS, METRIC_CHANGES, PLACEMENT_TYPES, STAGES, TARGETS, TOTALS } from '@/pages/Builder/sampleData/const'
import type { ElementData, GroupSample, GroupTotals, MetricValues, Totals } from '@/pages/Builder/sampleData/types'
import type { GroupBy, Platform, ReportElement, StageGroup } from '@/pages/Builder/types'

const PLATFORMS: Platform[] = ['facebook', 'instagram', 'google_ads']

/** Stands in for the backend (MetricQueryService): returns the numbers for a split and the element's platforms. */

const divide = (a?: number, b?: number) => (a !== undefined && b ? a / b : undefined)

/** How far `value` is from `base`, in %. */
const getDifference = (value?: number, base?: number) =>
  value === undefined || !base ? undefined : ((value - base) / base) * 100

const toPercent = (share?: number) => (share === undefined ? undefined : share * 100)

/** Ratios are calculated from the totals, never averaged. */
const toValues = ({ spend, orders, revenue, reach, installs, registrations, volume, ...totals }: Totals): MetricValues => ({
  spend,
  orders,
  revenue,
  reach,
  installs,
  registrations,
  volume,
  cost_per_order: divide(spend, orders),
  roas: divide(revenue, spend),
  aov: divide(revenue, orders),
  cost_per_install: divide(totals.appSpend, installs),
  paying_users: totals.payingUsers,
  impressions: totals.impressions,
  clicks: totals.clicks,
  ctr: toPercent(divide(totals.clicks, totals.impressions)),
  cpc: divide(spend, totals.clicks),
  cpm: divide(spend, divide(totals.impressions, 1000)),
  frequency: divide(totals.reachImpressions, reach),
  video_views: totals.videoViews,
  leads: totals.leads,
  qualified_leads: totals.qualifiedLeads,
  qualification_rate: toPercent(divide(totals.qualifiedLeads, totals.leads)),
  cost_per_lead: divide(spend, totals.leads),
  cost_per_qualified_lead: divide(spend, totals.qualifiedLeads),
  deals: totals.deals,
  deal_value: totals.dealValue,
  cost_per_deal: divide(spend, totals.deals),
  planned_spend: totals.plannedSpend,
  spend_variance: getDifference(spend, totals.plannedSpend),
  impression_share: totals.impressionShare,
  organic_reach: totals.organicReach,
  engagements: totals.engagements,
  engagement_rate: toPercent(divide(totals.engagements, totals.organicReach)),
})

/** Everything that can be added up. Reach, impression share and organic reach can't. */
const SUMMABLE = [
  'spend',
  'orders',
  'revenue',
  'installs',
  'appSpend',
  'registrations',
  'payingUsers',
  'volume',
  'impressions',
  'reachImpressions',
  'clicks',
  'videoViews',
  'plannedSpend',
  'leads',
  'qualifiedLeads',
  'visits',
  'deals',
  'dealValue',
] as const

const sumTotals = (parts: Totals[]): Totals => {
  const totals: Totals = {}
  for (const field of SUMMABLE) {
    const values = parts.map((part) => part[field]).filter((value) => value !== undefined)
    if (values.length > 0) totals[field] = values.reduce((sum, value) => sum + value, 0)
  }
  return totals
}

/** The chosen platforms added together. Empty: all platforms. */
const getTotals = (platforms: Platform[]): Totals => {
  if (platforms.length === 0) return TOTALS.all
  const totals = sumTotals(platforms.map((platform) => TOTALS[platform]))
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

const filterTotals = (platforms: Platform[], totals: Totals): Totals => {
  if (platforms.length === 0) return totals
  const filtered: Totals = {}
  for (const field of [...SUMMABLE, 'reach'] as const) filtered[field] = filterValue(platforms, field, totals[field])
  return filtered
}

/** The groups the chosen platforms have. A group of one platform is kept or dropped whole; any other is filtered inside. */
const filterGroups = (platforms: Platform[], groups: GroupTotals[]) =>
  groups
    .filter(({ platform }) => platforms.length === 0 || !platform || platforms.some((chosen) => chosen === platform))
    .map((group) => (group.platform ? group : { ...group, totals: filterTotals(platforms, group.totals) }))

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

const formatNumber = (value: number) => value.toLocaleString('en-US')
const formatMoney = (value: number) => `${formatNumber(value)} GEL`

const getPlacementTypes = (platforms: Platform[]): GroupSample[] => {
  const placements = filterGroups(platforms, GROUP_TOTALS.placement)
  return Object.entries(PLACEMENT_TYPES).flatMap(([label, names]) => {
    const parts = placements.filter((placement) => names.includes(placement.label))
    return parts.length > 0 ? [{ label, values: toValues(sumTotals(parts.map((part) => part.totals))) }] : []
  })
}

/** What the ads brought next to the business total. Text, because the unit differs per row. */
const getOutcomes = (platforms: Platform[]): GroupSample[] => {
  const totals = getTotals(platforms)
  const outcomes = [
    { label: 'Orders', ads: totals.orders, total: BUSINESS_TOTALS.orders, format: formatNumber },
    { label: 'Revenue', ads: totals.revenue, total: BUSINESS_TOTALS.revenue, format: formatMoney },
    { label: 'Installs', ads: totals.installs, total: BUSINESS_TOTALS.installs, format: formatNumber },
    { label: 'Registrations', ads: totals.registrations, total: BUSINESS_TOTALS.registrations, format: formatNumber },
    { label: 'Paying users', ads: totals.payingUsers, total: BUSINESS_TOTALS.paying_users, format: formatNumber },
  ]
  return outcomes.map(({ label, ads, total, format }) => ({
    label,
    values: {
      attributed_result: ads === undefined ? undefined : format(ads),
      business_total: total === undefined ? undefined : format(total),
      share_of_total: toPercent(divide(ads, total)),
      /** Spend per 1 GEL of revenue says nothing useful as a cost. */
      blended_cost: label === 'Revenue' ? undefined : divide(totals.spend, total),
    },
  }))
}

/** Targets are set for the whole report, so a platform filter has none to compare with. */
const getTargets = (platforms: Platform[]): GroupSample[] => {
  if (platforms.length > 0) return []
  const { spend = 0, orders = 0, revenue = 0, registrations = 0 } = TOTALS.all
  const costPerOrder = spend / orders
  return [
    { label: 'Orders', values: { target: formatNumber(TARGETS.orders), actual: formatNumber(orders), against_target: getDifference(orders, TARGETS.orders) } },
    { label: 'Revenue', values: { target: formatMoney(TARGETS.revenue), actual: formatMoney(revenue), against_target: getDifference(revenue, TARGETS.revenue) } },
    { label: 'Spend', values: { target: formatMoney(TARGETS.spend), actual: formatMoney(spend), against_target: getDifference(spend, TARGETS.spend) } },
    {
      label: 'Cost per order',
      values: {
        target: `${TARGETS.cost_per_order.toFixed(2)} GEL`,
        actual: `${costPerOrder.toFixed(2)} GEL`,
        against_target: getDifference(costPerOrder, TARGETS.cost_per_order),
      },
    },
    { label: 'Registrations', values: { actual: formatNumber(registrations) } },
  ]
}

/** Totals without a split. Volume only exists per funnel stage. */
export const getTotalValues = (platforms: Platform[]): MetricValues => ({ ...toValues(getTotals(platforms)), volume: undefined })

export const getGroupSamples = (groupBy: GroupBy, platforms: Platform[]): GroupSample[] => {
  if (groupBy === 'channel') return getChannels(platforms)
  if (groupBy === 'platform') return getPlatforms(platforms)
  if (groupBy === 'placement_type') return getPlacementTypes(platforms)
  if (groupBy === 'outcome') return getOutcomes(platforms)
  if (groupBy === 'target') return getTargets(platforms)
  if (groupBy === 'stage' || groupBy === 'ad_stage' || groupBy === 'app_stage' || groupBy === 'lead_stage') return getStages(groupBy, platforms)
  if (groupBy === 'module') return getModules(platforms)
  return filterGroups(platforms, GROUP_TOTALS[groupBy]).map(({ label, totals, format }) => ({
    label,
    values: toValues({ ...totals, spend: totals.spend ?? totals.appSpend }),
    ...(format && { format }),
  }))
}

/** The one place where an element gets its numbers. The backend's request per element replaces it. */
export const getElementData = ({ groupBy, platforms }: Pick<ReportElement, 'groupBy' | 'platforms'>): ElementData => ({
  totals: getTotalValues(platforms),
  groups: groupBy ? getGroupSamples(groupBy, platforms) : [],
  allGroupLabels: groupBy ? getGroupSamples(groupBy, []).map((group) => group.label) : [],
  changes: METRIC_CHANGES,
  businessTotals: BUSINESS_TOTALS,
})
