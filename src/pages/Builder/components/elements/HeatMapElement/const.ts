import type { GroupBy } from '@/pages/Builder/types'

/** What the rows and the columns can be: splits with few groups and short names. */
export const HEAT_MAP_SPLITS: GroupBy[] = ['weekday', 'hour', 'age', 'gender', 'channel', 'platform', 'device']

/** With more columns than this, cells are narrow and show short values. */
export const MAX_WIDE_COLUMNS = 3
