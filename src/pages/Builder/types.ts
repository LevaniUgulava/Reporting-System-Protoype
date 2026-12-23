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
  /** The default metrics, one detail each: one per KPI card or table column, one line per line chart metric, one bar per stacked or side-by-side metric, exactly one for a bar chart, column chart, funnel or heat map. */
  metrics?: MetricKey[]
  /** The default split: one bar or table row per group. */
  groupBy?: GroupBy
  /** Table: groups left out at first. The team can add them as rows. */
  hiddenRows?: string[]
  /** Note: the default notes. */
  notes?: Omit<ElementNote, 'id'>[]
}

/** One written note, e.g. "What happened". */
export interface ElementNote {
  id: string
  title: string
  text: string
}

export type MetricKey =
  | 'orders'
  | 'revenue'
  | 'spend'
  | 'cost_per_order'
  | 'roas'
  | 'aov'
  | 'reach'
  | 'installs'
  | 'cost_per_install'
  | 'registrations'
  | 'paying_users'
  | 'volume'
  | 'step_rate'
  | 'drop_off'
  | 'result'
  | 'cost_per_result'
  | 'change'

/** One detail of an element (one KPI card, one table column, or the metric of a bar chart). It names a metric; it never holds the number. */
export interface ElementDetail {
  id: string
  metricKey: MetricKey
  /** Null while the report is a draft: the current version is used. Publishing fills it in, so the report keeps its version. */
  metricVersion: number | null
  labelEn: string
  labelKa: string
}

/** Funnel stages: on the site, on the ad platform, or in the app. Each funnel shows one of them. */
export type StageGroup = 'stage' | 'ad_stage' | 'app_stage'

/** How an element's numbers are split, e.g. one bar per campaign. */
export type GroupBy = 'day' | 'month' | 'channel' | 'platform' | 'campaign' | 'region' | 'segment' | 'app_campaign' | StageGroup | 'module'

/** Where the ads ran. An element can show only some of them. */
export type Platform = 'facebook' | 'instagram' | 'google_ads'

/** One element in the report: everything the user can edit. Starts as a copy of its `ElementTemplate`. */
export interface ReportElement {
  title: string
  purpose: string
  details: ElementDetail[]
  /** Null when the element isn't split into groups. */
  groupBy: GroupBy | null
  /** Table: groups the user left out. All others are shown, so new groups in the data appear by themselves. */
  hiddenRows: string[]
  /** Written by the team. Empty for every element except the note. */
  notes: ElementNote[]
  /** The element shows only these platforms. Empty: all of them. */
  platforms: Platform[]
  /** Whether the client sees the platform tags. The numbers are filtered either way. */
  isPlatformsVisible: boolean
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
