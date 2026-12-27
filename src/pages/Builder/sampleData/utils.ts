import { PLATFORM_LABELS } from '@/pages/Builder/const'
import {
  AGE_GENDER,
  AGES,
  BUSINESS_TOTALS,
  FACEBOOK_AND_INSTAGRAM_REACH,
  GENDERS,
  GROUP_TOTALS,
  HOURS,
  METRIC_CHANGES,
  OTHER_PART,
  PLACEMENT_TYPES,
  STAGES,
  TARGETS,
  TOTALS,
  WEEKDAY_HOURS,
  WEEKDAYS,
} from '@/pages/Builder/sampleData/const'
import type { ElementData, GroupPart, GroupSample, GroupTotals, MetricValues, Totals } from '@/pages/Builder/sampleData/types'
import type { DataFilter, FilterField, GroupBy, MetricKey, Platform, ReportElement, StageGroup } from '@/pages/Builder/types'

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

/** What the data is limited to. */
interface Scope {
  /** Empty: all platforms. */
  platforms: Platform[]
  /** All filters except platforms. */
  filters: DataFilter[]
}

const NO_LIMITS: Scope = { platforms: [], filters: [] }

const isPassed = ({ operator, values }: DataFilter, value: string) => values.includes(value) === (operator === 'is')

/** Joins the element's platforms and filters with the report's. Null: together they leave nothing. */
const getScope = ({ platforms, filters }: Pick<ReportElement, 'platforms' | 'filters'>, reportFilters: DataFilter[]): Scope | null => {
  const active = [...reportFilters, ...filters].filter((filter) => filter.values.length > 0)
  const platformFilters = active.filter((filter) => filter.field === 'platform')
  const allowed = PLATFORMS.filter(
    (platform) =>
      (platforms.length === 0 || platforms.includes(platform)) && platformFilters.every((filter) => isPassed(filter, platform)),
  )
  if (allowed.length === 0) return null
  return {
    platforms: platforms.length === 0 && platformFilters.length === 0 ? [] : allowed,
    filters: active.filter((filter) => filter.field !== 'platform'),
  }
}

/** The sample has no such number per campaign, region or device, so another one gives the share. */
const SHARE_FIELD: Partial<Record<keyof Totals, keyof Totals>> = { volume: 'orders', reachImpressions: 'impressions', visits: 'leads' }

/** The part of the period total a filter keeps. Undefined when the sample doesn't have the number for it. */
const getFilterShare = (filter: DataFilter, field: keyof Totals) => {
  if (filter.field === 'platform') return 1
  const shareField = SHARE_FIELD[field] ?? field
  const rows = GROUP_TOTALS[filter.field].filter(({ totals }) => totals[shareField] !== undefined)
  if (rows.length === 0) return undefined
  const chosen = rows.filter(({ label }) => filter.values.includes(label)).reduce((sum, { totals }) => sum + (totals[shareField] ?? 0), 0)
  const share = divide(chosen, TOTALS.all[shareField])
  return share === undefined || filter.operator === 'is' ? share : 1 - share
}

const getFiltersShare = (filters: DataFilter[], field: keyof Totals) =>
  filters.reduce<number | undefined>((share, filter) => {
    const next = getFilterShare(filter, field)
    return share === undefined || next === undefined ? undefined : share * next
  }, 1)

const getPlatformTotals = (platforms: Platform[]): Totals => {
  if (platforms.length === 0) return TOTALS.all
  const totals = sumTotals(platforms.map((platform) => TOTALS[platform]))
  totals.reach =
    platforms.includes('facebook') && platforms.includes('instagram')
      ? FACEBOOK_AND_INSTAGRAM_REACH
      : platforms.map((platform) => TOTALS[platform].reach).find((reach) => reach !== undefined)
  return totals
}

/** The part of `value` that is inside the scope. Missing when the sample can't tell. */
const limitValue = ({ platforms, filters }: Scope, field: keyof Totals, value?: number) => {
  const platformShare = platforms.length === 0 ? 1 : divide(getPlatformTotals(platforms)[field], TOTALS.all[field])
  const filterShare = getFiltersShare(filters, field)
  return value === undefined || platformShare === undefined || filterShare === undefined
    ? undefined
    : Math.round(value * platformShare * filterShare)
}

const limitTotals = (scope: Scope, totals: Totals): Totals => {
  if (scope.platforms.length === 0 && scope.filters.length === 0) return totals
  const limited: Totals = {}
  for (const field of [...SUMMABLE, 'reach'] as const) limited[field] = limitValue(scope, field, totals[field])
  return limited
}

/** The totals inside the scope. */
const getTotals = ({ platforms, filters }: Scope): Totals => limitTotals({ platforms: [], filters }, getPlatformTotals(platforms))

/** A group of one platform is kept or dropped whole; any other is limited inside. */
const limitGroups = (scope: Scope, groups: GroupTotals[]): GroupTotals[] =>
  groups
    .filter(({ platform }) => scope.platforms.length === 0 || !platform || scope.platforms.some((chosen) => chosen === platform))
    .map((group) => ({ ...group, totals: limitTotals(group.platform ? { ...scope, platforms: [] } : scope, group.totals) }))

/** Facebook and Instagram are both Meta. */
const getChannels = (scope: Scope): GroupTotals[] => {
  const limit = (totals: Totals) => limitTotals({ ...scope, platforms: [] }, totals)
  const isAll = scope.platforms.length === 0
  const meta = scope.platforms.filter((platform) => platform !== 'google_ads')
  return [
    ...(isAll || meta.length > 0 ? [{ label: 'Meta', totals: limit(isAll ? TOTALS.meta : getPlatformTotals(meta)) }] : []),
    ...(isAll || scope.platforms.includes('google_ads') ? [{ label: 'Google Ads', totals: limit(TOTALS.google_ads) }] : []),
  ]
}

const getPlacementTypes = (scope: Scope): GroupTotals[] => {
  const placements = limitGroups(scope, GROUP_TOTALS.placement)
  return Object.entries(PLACEMENT_TYPES).flatMap(([label, names]) => {
    const parts = placements.filter((placement) => names.includes(placement.label))
    return parts.length > 0 ? [{ label, totals: sumTotals(parts.map((part) => part.totals)) }] : []
  })
}

type Side = 'age' | 'gender' | 'weekday' | 'hour'
interface Cell extends Partial<Record<Side, string>> {
  totals: Totals
}

const SIDES: Record<Side, { labels: string[]; cells: Cell[] }> = {
  age: { labels: AGES, cells: AGE_GENDER },
  gender: { labels: GENDERS, cells: AGE_GENDER },
  weekday: { labels: WEEKDAYS, cells: WEEKDAY_HOURS },
  hour: { labels: HOURS, cells: WEEKDAY_HOURS },
}

const isSide = (groupBy: GroupBy): groupBy is Side => groupBy in SIDES

/** The splits with their own rules: no totals per group, so they can't have a second split. */
type SpecialSplit = StageGroup | 'module' | 'outcome' | 'target'

const getGroups = (groupBy: Exclude<GroupBy, SpecialSplit>, scope: Scope): GroupTotals[] => {
  if (groupBy === 'channel') return getChannels(scope)
  if (groupBy === 'placement_type') return getPlacementTypes(scope)
  if (groupBy === 'platform') {
    return PLATFORMS.filter((platform) => scope.platforms.length === 0 || scope.platforms.includes(platform)).map((platform) => ({
      label: PLATFORM_LABELS[platform],
      totals: getTotals({ ...scope, platforms: [platform] }),
    }))
  }
  if (isSide(groupBy)) {
    const { labels, cells } = SIDES[groupBy]
    return labels.map((label) => ({
      label,
      totals: limitTotals(scope, sumTotals(cells.filter((cell) => cell[groupBy] === label).map((cell) => cell.totals))),
    }))
  }
  /** A filter on the same field keeps or drops whole groups. */
  const own = scope.filters.filter((filter) => filter.field === groupBy)
  return limitGroups(
    { ...scope, filters: scope.filters.filter((filter) => filter.field !== groupBy) },
    GROUP_TOTALS[groupBy].filter(({ label }) => own.every((filter) => isPassed(filter, label))),
  )
}

const toSampleValues = (totals: Totals) => toValues({ ...totals, spend: totals.spend ?? totals.appSpend, volume: undefined })

/**
 * Divides one group by the second split. The sample only knows age with gender and weekday with hour;
 * for any other pair every group is divided like the period total.
 */
const getParts = (group: GroupTotals, groupBy: GroupBy, splitBy: Exclude<GroupBy, SpecialSplit>, scope: Scope): GroupPart[] => {
  if (isSide(groupBy) && isSide(splitBy) && SIDES[groupBy].cells === SIDES[splitBy].cells) {
    return SIDES[splitBy].labels.map((label) => {
      const cell = SIDES[splitBy].cells.find((item) => item[groupBy] === group.label && item[splitBy] === label)
      return { label, values: toSampleValues(limitTotals(scope, cell?.totals ?? {})) }
    })
  }
  /** A group of one platform has parts only on that platform. `other` is Meta. */
  const platforms: Platform[] = group.platform === 'other' ? ['facebook', 'instagram'] : group.platform ? [group.platform] : scope.platforms
  const partScope = { ...scope, platforms }
  const all = getTotals(partScope)
  const before: Totals = {}
  const parts = getGroups(splitBy, partScope).map(({ label, totals }) => {
    const part: Totals = {}
    for (const field of SUMMABLE) {
      const value = group.totals[field]
      const partTotal = totals[field]
      const total = all[field]
      if (value === undefined || partTotal === undefined || !total) continue
      /** Rounded from the start, so the parts add up to the group. */
      const start = before[field] ?? 0
      before[field] = start + partTotal
      part[field] = Math.round((value * (start + partTotal)) / total) - Math.round((value * start) / total)
    }
    return { label, values: toSampleValues(part) }
  })

  /** Regions and platforms don't cover everything: the rest is its own part, so the parts are always the whole group. */
  const other: Totals = {}
  for (const field of SUMMABLE) {
    const value = group.totals[field]
    const total = all[field]
    const covered = before[field]
    if (value === undefined || covered === undefined || !total || covered / total > 0.995) continue
    other[field] = value - Math.round((value * covered) / total)
  }
  return Object.keys(other).length > 0 ? [...parts, { label: OTHER_PART, values: toSampleValues(other) }] : parts
}

/** Rates are calculated after the filter, from the stage before. */
const getStages = (group: StageGroup, scope: Scope): GroupSample[] => {
  const volumes = STAGES[group].map(({ field, volume }) => limitValue(scope, field, volume))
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

const getModules = (scope: Scope): GroupSample[] => {
  const { spend, orders = 0, installs = 0, appSpend } = getTotals(scope)
  const purchases = getStages('stage', scope).at(-1)?.values.volume ?? 0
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

/** What the ads brought next to the business total. Text, because the unit differs per row. */
const getOutcomes = (scope: Scope): GroupSample[] => {
  const totals = getTotals(scope)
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

/** Targets are set for all of the client's ads, so filtered numbers have none to compare with. */
const getTargets = ({ platforms, filters }: Scope): GroupSample[] => {
  if (platforms.length > 0 || filters.length > 0) return []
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

/** These have no second split. */
export const isSpecialSplit = (groupBy: GroupBy): groupBy is SpecialSplit =>
  groupBy in STAGES || groupBy === 'module' || groupBy === 'outcome' || groupBy === 'target'

const getSpecialGroups = (groupBy: SpecialSplit, scope: Scope): GroupSample[] => {
  if (groupBy === 'module') return getModules(scope)
  if (groupBy === 'outcome') return getOutcomes(scope)
  if (groupBy === 'target') return getTargets(scope)
  return getStages(groupBy, scope)
}

const getGroupSamples = (groupBy: GroupBy, splitBy: GroupBy | null, scope: Scope): GroupSample[] => {
  if (isSpecialSplit(groupBy)) return getSpecialGroups(groupBy, scope)
  return getGroups(groupBy, scope).map((group) => ({
    label: group.label,
    values: toSampleValues(group.totals),
    ...(splitBy && !isSpecialSplit(splitBy) && { parts: getParts(group, groupBy, splitBy, scope) }),
    ...(group.format && { format: group.format }),
  }))
}

const getTotalValues = (scope: Scope): MetricValues => ({ ...toValues(getTotals(scope)), volume: undefined })

const getLabels = (groupBy: GroupBy | null) => (groupBy ? getGroupSamples(groupBy, null, NO_LIMITS).map((group) => group.label) : [])

/** Whether the platforms have this metric for this split (and the second one), or a total when there is no split. */
export const hasMetric = (groupBy: GroupBy | null, metricKey: MetricKey, platforms: Platform[], splitBy: GroupBy | null = null) => {
  const scope: Scope = { platforms, filters: [] }
  return groupBy === null
    ? getTotalValues(scope)[metricKey] !== undefined
    : getGroupSamples(groupBy, splitBy, scope).some(({ values, parts }) =>
        parts ? parts.some((part) => part.values[metricKey] !== undefined) : values[metricKey] !== undefined,
      )
}

/** The values a filter can choose from. */
export const getFilterOptions = (field: FilterField): { value: string; label: string }[] =>
  field === 'platform'
    ? PLATFORMS.map((platform) => ({ value: platform, label: PLATFORM_LABELS[platform] }))
    : GROUP_TOTALS[field].map(({ label }) => ({ value: label, label }))

/** The one place where an element gets its numbers. The backend's request per element replaces it. */
export const getElementData = (element: Pick<ReportElement, 'groupBy' | 'splitBy' | 'platforms' | 'filters'>, reportFilters: DataFilter[]): ElementData => {
  const { groupBy, splitBy } = element
  const scope = getScope(element, reportFilters)
  return {
    totals: scope ? getTotalValues(scope) : {},
    groups: scope && groupBy ? getGroupSamples(groupBy, splitBy, scope) : [],
    allGroupLabels: getLabels(groupBy),
    splitLabels: splitBy ? [...getLabels(splitBy), OTHER_PART] : [],
    changes: METRIC_CHANGES,
    businessTotals: BUSINESS_TOTALS,
  }
}
