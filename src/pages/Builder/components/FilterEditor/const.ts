import type { DataFilter, FilterField } from '@/pages/Builder/types'

export const FILTER_FIELD_LABELS: Record<FilterField, string> = {
  platform: 'Platform',
  campaign: 'Campaign',
  region: 'Region',
  device: 'Device',
}

export const OPERATOR_LABELS: Record<DataFilter['operator'], string> = { is: 'Only', is_not: 'Without' }

export const REPORT_FILTER_FIELDS: FilterField[] = ['platform', 'campaign', 'region', 'device']

/** An element has its own platform tags. */
export const ELEMENT_FILTER_FIELDS: FilterField[] = ['campaign', 'region', 'device']

export const FILTER_VALUE =
  'h-7 px-2.5 text-xs shadow-none data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'
