import type { ComponentType } from 'react'
import type { ElementType } from '@/pages/Builder/types'
import { BarChartElement } from '@/pages/Builder/components/elements/BarChartElement/BarChartElement'
import { ColumnChartElement } from '@/pages/Builder/components/elements/ColumnChartElement/ColumnChartElement'
import { FunnelChartElement } from '@/pages/Builder/components/elements/FunnelChartElement/FunnelChartElement'
import { KpiCardsElement } from '@/pages/Builder/components/elements/KpiCardsElement/KpiCardsElement'
import { CreativeGalleryElement } from '@/pages/Builder/components/elements/CreativeGalleryElement/CreativeGalleryElement'
import { DefinitionsElement } from '@/pages/Builder/components/elements/DefinitionsElement/DefinitionsElement'
import { TableElement } from '@/pages/Builder/components/elements/TableElement/TableElement'
import { LineChartElement } from '@/pages/Builder/components/elements/LineChartElement/LineChartElement'
import { StackedBarElement } from '@/pages/Builder/components/elements/StackedBarElement/StackedBarElement'
import { SideBySideBarsElement } from '@/pages/Builder/components/elements/SideBySideBarsElement/SideBySideBarsElement'
import { HeatMapElement } from '@/pages/Builder/components/elements/HeatMapElement/HeatMapElement'
import { NoteElement } from '@/pages/Builder/components/elements/NoteElement/NoteElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/**
 * Element mapper: one component per element type. Modules never import element
 * components directly; ElementRenderer looks them up here.
 */
export const ELEMENT_MAPPER: Record<ElementType, ComponentType<ElementProps>> = {
  kpi_cards: KpiCardsElement,
  table: TableElement,
  bar_chart: BarChartElement,
  line_chart: LineChartElement,
  stacked_bar: StackedBarElement,
  side_by_side_bars: SideBySideBarsElement,
  funnel_chart: FunnelChartElement,
  column_chart: ColumnChartElement,
  creative_gallery: CreativeGalleryElement,
  heat_map: HeatMapElement,
  note: NoteElement,
  definitions: DefinitionsElement,
}
