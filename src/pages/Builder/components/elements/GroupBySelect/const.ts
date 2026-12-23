import type { GroupBy } from '@/pages/Builder/types'

/** Every way to split the numbers, in the order shown in the select. */
export const GROUP_BY_LABELS: Record<GroupBy, string> = {
  day: 'Day',
  month: 'Month',
  channel: 'Channel',
  platform: 'Platform',
  campaign: 'Campaign',
  region: 'Region',
  segment: 'Age and gender',
  app_campaign: 'App campaign',
  stage: 'Site stage',
  ad_stage: 'Ad stage',
  app_stage: 'App stage',
  module: 'Module',
}
