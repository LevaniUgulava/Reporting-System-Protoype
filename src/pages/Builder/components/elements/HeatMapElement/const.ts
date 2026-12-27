import { AGES, GENDERS, getSegmentLabel, getWeekdayHourLabel, HOURS, WEEKDAYS } from '@/pages/Builder/sampleData/const'
import type { HeatMapGrid } from '@/pages/Builder/components/elements/HeatMapElement/types'
import type { GroupBy } from '@/pages/Builder/types'

/** The splits that have two sides, and how each is drawn. */
export const HEAT_MAP_GRIDS: Partial<Record<GroupBy, HeatMapGrid>> = {
  segment: { rowTitle: 'Age', rows: AGES, columns: GENDERS, getLabel: (age, gender) => getSegmentLabel(gender, age) },
  weekday_hour: { rowTitle: 'Hour', rows: HOURS, columns: WEEKDAYS, getLabel: (hour, weekday) => getWeekdayHourLabel(weekday, hour) },
}

export const HEAT_MAP_SPLITS: GroupBy[] = ['segment', 'weekday_hour']

/** With more columns than this, cells are narrow and show short values. */
export const MAX_WIDE_COLUMNS = 3
