import type { GroupBy, MetricKey } from '@/pages/Builder/types'

export const SHARE_SPLITS: GroupBy[] = ['channel', 'platform', 'goal', 'campaign', 'placement_type', 'device']

/** Only numbers that can be added up have shares. */
export const SHARE_METRICS: MetricKey[] = ['spend', 'orders', 'revenue', 'installs', 'registrations', 'paying_users', 'impressions', 'clicks', 'leads']

/** Smaller segments have no text inside; the tooltip has it. */
export const MIN_LABELED_SHARE = 12
