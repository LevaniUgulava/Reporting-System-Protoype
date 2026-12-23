import type { GroupBy } from '@/pages/Builder/types'

/** Every way to split the numbers, in the order shown in the select. */
export const GROUP_BY_LABELS: Record<GroupBy, string> = {
  month: 'Month',
  channel: 'Channel',
  platform: 'Platform',
  campaign: 'Campaign',
  region: 'Region',
  segment: 'Age and gender',
  app_campaign: 'App campaign',
  stage: 'Stage',
  module: 'Module',
}
