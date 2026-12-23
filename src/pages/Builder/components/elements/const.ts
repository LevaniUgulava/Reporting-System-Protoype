import type { ComponentType } from 'react'
import type { ElementType } from '@/pages/Builder/types'
import { BarChartElement } from '@/pages/Builder/components/elements/BarChartElement/BarChartElement'
import { ColumnChartElement } from '@/pages/Builder/components/elements/ColumnChartElement/ColumnChartElement'
import { FunnelChartElement } from '@/pages/Builder/components/elements/FunnelChartElement/FunnelChartElement'
import { KpiCardsElement } from '@/pages/Builder/components/elements/KpiCardsElement/KpiCardsElement'
import { PlaceholderElement } from '@/pages/Builder/components/elements/PlaceholderElement/PlaceholderElement'
import { TableElement } from '@/pages/Builder/components/elements/TableElement/TableElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/**
 * Element mapper: one component per element type. Modules never import element
 * components directly; ElementRenderer looks them up here.
 * Types still on PlaceholderElement are not built yet.
 */
export const ELEMENT_MAPPER: Record<ElementType, ComponentType<ElementProps>> = {
  kpi_cards: KpiCardsElement,
  table: TableElement,
  bar_chart: BarChartElement,
  line_chart: PlaceholderElement,
  stacked_bar: PlaceholderElement,
  side_by_side_bars: PlaceholderElement,
  funnel_chart: FunnelChartElement,
  column_chart: ColumnChartElement,
  creative_gallery: PlaceholderElement,
  heat_map: PlaceholderElement,
  note: PlaceholderElement,
}
