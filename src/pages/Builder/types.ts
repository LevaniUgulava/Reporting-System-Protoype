export type ModuleKey = 'overview' | 'campaigns' | 'demographics' | 'funnel' | 'app'

/** Element types from the Module Library. Each type is one React component (see ELEMENT_MAPPER). */
export type ElementType =
  | 'kpi_cards'
  | 'table'
  | 'bar_chart'
  | 'line_chart'
  | 'stacked_bar'
  | 'side_by_side_bars'
  | 'funnel_chart'
  | 'column_chart'
  | 'creative_gallery'
  | 'heat_map'
  | 'note'

export interface ElementTemplate {
  /** Unique across all modules, e.g. `campaigns.table`. Sample data is keyed by it. */
  key: string
  type: ElementType
  title: string
  /** Default purpose line: what the element shows. */
  purpose: string
  /** KPI cards: the default metrics, one card each. */
  metrics?: MetricKey[]
  /** Bar chart: the default bars. */
  bars?: BarItem[]
}

export type MetricKey = 'orders' | 'revenue' | 'spend' | 'cost_per_order' | 'roas' | 'aov'

/** One detail of an element (so far: one KPI card). It names a metric; it never holds the number. */
export interface ElementDetail {
  id: string
  metricKey: MetricKey
  labelEn: string
  labelKa: string
}

/** One bar of a bar chart. Typed by hand for now; later the bars come from a metric and a grouping. */
export interface BarItem {
  id: string
  label: string
  value: number
}

/** One element in the report: everything the user can edit. Starts as a copy of its `ElementTemplate`. */
export interface ReportElement {
  title: string
  purpose: string
  details: ElementDetail[]
  bars: BarItem[]
}

/** A fixed module template: its elements, in order. */
export interface ModuleTemplate {
  key: ModuleKey
  name: string
  question: string
  elements: ElementTemplate[]
}

/** A module picked into the report. Starts as a copy of its `ModuleTemplate`. */
export interface ReportModule {
  key: ModuleKey
  /** Keys of the elements shown in the report, in order. */
  visibleElementKeys: string[]
  /** Every element of the module by element key. Hidden ones stay here, so their edits are kept. */
  elements: Record<string, ReportElement>
}

export type BuilderStep = 'template' | 'edit'

/** How the report is changed: by chat (default) or by hand. */
export type WorkspaceMode = 'chat' | 'manual'

/** A user message, an assistant reply, or a note about a change made by hand. */
export type ChatMessageRole = 'user' | 'assistant' | 'event'

export interface ChatMessage {
  id: string
  role: ChatMessageRole
  text: string
}

export type PreviewDevice = 'phone' | 'desktop'

/** The report being built: shown in the builder header and on the hosted report. */
export interface Report {
  clientMark: string
  title: string
  status: string
  comparedWith: string
  language: string
  dataDate: string
  dataSource: string
  /** Address of the hosted report. */
  url: string
}
