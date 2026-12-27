import type { GroupBy } from '@/pages/Builder/types'

/** The second split of a chart: few enough groups for one color each. */
export const COLOR_SPLITS: GroupBy[] = ['channel', 'platform', 'goal', 'campaign', 'placement_type', 'device', 'region', 'age', 'gender']

/** Every way to split the numbers, in the order shown in the select. */
export const GROUP_BY_LABELS: Record<GroupBy, string> = {
  day: 'Day',
  month: 'Month',
  weekday: 'Weekday',
  hour: 'Hour',
  channel: 'Channel',
  platform: 'Platform',
  goal: 'Goal',
  campaign: 'Campaign',
  audience: 'Audience family',
  ad_set: 'Ad set',
  creative: 'Creative',
  creative_placement: 'Creative and placement',
  placement_type: 'Placement type',
  placement: 'Placement',
  device: 'Device',
  region: 'Region',
  age: 'Age',
  gender: 'Gender',
  segment: 'Age and gender',
  category: 'Category',
  app_campaign: 'App campaign',
  search_term: 'Search term',
  keyword: 'Keyword',
  post: 'Post',
  stage: 'Site stage',
  ad_stage: 'Ad stage',
  app_stage: 'App stage',
  lead_stage: 'Lead stage',
  module: 'Module',
  outcome: 'Outcome',
  target: 'Target metric',
}
