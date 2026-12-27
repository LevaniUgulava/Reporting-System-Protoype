import type { MetricKey } from '@/pages/Builder/types'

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

/** One group (e.g. one campaign) with its values. A metric the data doesn't have for this split is missing. */
export interface GroupSample {
  label: string
  values: MetricValues
}

/** All numbers one element needs. The live report gets fresh ones; a snapshot saves its own. */
export interface ElementData {
  /** Totals for the element's platforms, without a split. */
  totals: MetricValues
  /** The element's split. Empty when there is none. */
  groups: GroupSample[]
  /** Names of all groups without the platform filter, so chart colors stay the same when it changes. */
  allGroupLabels: string[]
  /** Change against the compared period, e.g. "up 6.4%". */
  changes: Partial<Record<MetricKey, string>>
  /** From the client's own data. */
  businessTotals: Partial<Record<MetricKey, number>>
}

export interface MetricOption {
  id: string
  label: string
  disabled?: boolean
}
