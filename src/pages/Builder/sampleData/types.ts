import type { MetricKey, Platform } from '@/pages/Builder/types'

/** Numbers that are read from the data. Ratios are calculated from them. */
export interface Totals {
  spend?: number
  orders?: number
  revenue?: number
  reach?: number
  installs?: number
  /** Spend of the app campaigns only: the part of spend that installs are divided by. */
  appSpend?: number
  registrations?: number
  payingUsers?: number
  volume?: number
  impressions?: number
  /** Impressions on platforms that report reach: the part frequency is calculated from. */
  reachImpressions?: number
  clicks?: number
  videoViews?: number
  plannedSpend?: number
  leads?: number
  qualifiedLeads?: number
  visits?: number
  deals?: number
  dealValue?: number
  /** In %. Comes from Google Ads and can't be added up. */
  impressionShare?: number
  organicReach?: number
  engagements?: number
}

/** What a creative or post is. The gallery shows it until real previews are stored. */
export type CreativeFormat = 'image' | 'video' | 'carousel'

/** One group in the sample data, before the platform filter. */
export interface GroupTotals {
  label: string
  totals: Totals
  /** Set when the whole group belongs to one platform (`other`: a Meta placement outside Facebook and Instagram). The filter then keeps or drops it. */
  platform?: Platform | 'other'
  format?: CreativeFormat
}

export interface StageSample {
  label: string
  /** Unfiltered. */
  volume: number
  /** Change against September, in %. */
  change: number
  /** The total that says which part of the stage each platform brought. */
  field: keyof Totals
}

/** Text only when the unit differs per group (e.g. "1,000 orders"). */
export type MetricValues = Partial<Record<MetricKey, number | string>>

/** One part of a group, from the element's second split. */
export interface GroupPart {
  label: string
  values: MetricValues
}

/** One group (e.g. one campaign) with its values. A metric the data doesn't have for this split is missing. */
export interface GroupSample {
  label: string
  values: MetricValues
  /** Only with a second split. */
  parts?: GroupPart[]
  /** Creatives and posts only. */
  format?: CreativeFormat
}

/** All numbers one element needs. The live report gets fresh ones; a snapshot saves its own. */
export interface ElementData {
  /** Totals for the element's platforms, without a split. */
  totals: MetricValues
  /** The element's split. Empty when there is none. */
  groups: GroupSample[]
  /** Names of all groups without the platform filter, so chart colors stay the same when it changes. */
  allGroupLabels: string[]
  /** The same for the second split. */
  splitLabels?: string[]
  /** Change against the compared period, e.g. "up 6.4%". */
  changes: Partial<Record<MetricKey, string>>
  /** From the client's own data. */
  businessTotals: Partial<Record<MetricKey, number>>
}

export interface MetricOption {
  id: string
  label: string
}
