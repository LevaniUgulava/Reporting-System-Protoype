import type { ElementData } from '@/pages/Builder/sampleData/types'
export type ModuleKey =
  | 'overview'
  | 'goals'
  | 'channels'
  | 'campaigns'
  | 'audiences'
  | 'creatives'
  | 'placements'
  | 'demographics'
  | 'timing'
  | 'funnel'
  | 'revenue'
  | 'leads'
  | 'app'
  | 'impact'
  | 'budget'
  | 'organic'
  | 'search'
  | 'notes'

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
  | 'definitions'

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
  /** The default second split. */
  splitBy?: GroupBy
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
  | 'impressions'
  | 'clicks'
  | 'ctr'
  | 'cpc'
  | 'cpm'
  | 'frequency'
  | 'video_views'
  | 'leads'
  | 'qualified_leads'
  | 'qualification_rate'
  | 'cost_per_lead'
  | 'cost_per_qualified_lead'
  | 'deals'
  | 'deal_value'
  | 'cost_per_deal'
  | 'planned_spend'
  | 'spend_variance'
  | 'target'
  | 'actual'
  | 'against_target'
  | 'attributed_result'
  | 'business_total'
  | 'share_of_total'
  | 'blended_cost'
  | 'impression_share'
  | 'organic_reach'
  | 'engagements'
  | 'engagement_rate'

/** One detail of an element (one KPI card, one table column, or the metric of a bar chart). It names a metric; it never holds the number. */
export interface ElementDetail {
  id: string
  metricKey: MetricKey
  /** Null: the current version is used. A snapshot fills it in, so it keeps its version. */
  metricVersion: number | null
  labelEn: string
  labelKa: string
}

/** Funnel stages: on the site, on the ad platform, in the app, or in the CRM. Each funnel shows one of them. */
export type StageGroup = 'stage' | 'ad_stage' | 'app_stage' | 'lead_stage'

/** How an element's numbers are split, e.g. one bar per campaign. */
export type GroupBy =
  | 'day'
  | 'month'
  | 'weekday'
  | 'hour'
  | 'channel'
  | 'platform'
  | 'goal'
  | 'campaign'
  | 'audience'
  | 'ad_set'
  | 'creative'
  | 'creative_placement'
  | 'placement_type'
  | 'placement'
  | 'device'
  | 'region'
  | 'age'
  | 'gender'
  | 'segment'
  | 'category'
  | 'app_campaign'
  | 'search_term'
  | 'keyword'
  | 'post'
  | StageGroup
  | 'module'
  | 'outcome'
  | 'target'

/** What the data can be filtered by. An element filters platforms with its own tags (`platforms`). */
export type FilterField = 'platform' | 'campaign' | 'region' | 'device'

/** Leaves data out: only the chosen values, or everything except them. Without values it does nothing. */
export interface DataFilter {
  id: string
  field: FilterField
  operator: 'is' | 'is_not'
  values: string[]
}

/** Where the ads ran. An element can show only some of them. */
export type Platform = 'facebook' | 'instagram' | 'google_ads'

/** One element in the report: everything the user can edit. Starts as a copy of its `ElementTemplate`. */
export interface ReportElement {
  /** Decides which component draws it. Copied from the template, so a later template change can't break the report. */
  type: ElementType
  title: string
  purpose: string
  details: ElementDetail[]
  /** Null when the element isn't split into groups. */
  groupBy: GroupBy | null
  /** A second split inside every group: the colors of a column chart, the lines of a line chart, the columns of a heat map. Null: none. */
  splitBy: GroupBy | null
  /** Table: groups the user left out. All others are shown, so new groups in the data appear by themselves. */
  hiddenRows: string[]
  /** Written by the team. Empty for every element except the note. */
  notes: ElementNote[]
  /** The element shows only these platforms. Empty: all of them. */
  platforms: Platform[]
  /** Applied together with the report's filters. */
  filters: DataFilter[]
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

export type BuilderStep = 'setup' | 'template' | 'edit' | 'share'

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

/** First and last day, as `2026-10-01`. */
export interface DateRange {
  from: string
  to: string
}

export type ComparisonType = 'previous' | 'last_year' | 'custom'

/** What the period is compared with. The dates of `previous` and `last_year` follow the period, so they are never saved. */
export type Comparison = { type: Exclude<ComparisonType, 'custom'> } | { type: 'custom'; range: DateRange }

/** Draft: only the team sees the report. Published: the client can open its links. */
export type ReportStatus = 'draft' | 'published'

/** The report being built: shown in the builder header and on the hosted report. */
export interface Report {
  clientMark: string
  title: string
  period: DateRange
  comparison: Comparison
  /** Applied to every element. */
  filters: DataFilter[]
  language: string
  /** The day the data was pulled, as `2026-11-05`. The period can't end later. */
  dataDate: string
  dataSource: string
  /** Last part of the live link: /reports/<slug>. Null until the first publish. Then it stays, even when the name changes or the report is a draft again. */
  slug: string | null
  status: ReportStatus
}

/** A static copy of a published report: later edits and newer data never change it. */
export interface ReportSnapshot {
  /** Last part of its link: /reports/<slug>/snapshots/<id>. */
  id: string
  /** ISO date and time. */
  createdAt: string
  report: Report
  modules: ReportModule[]
  /** The saved numbers, by element key. */
  data: Record<string, ElementData>
}

/** The report behind a live link. It follows every edit. The client can open it, and its snapshots, only while `report.status` is published. */
export interface PublishedReport {
  report: Report
  modules: ReportModule[]
  /** ISO date and time of the last publish. */
  publishedAt: string
  /** Newest first. */
  snapshots: ReportSnapshot[]
}
