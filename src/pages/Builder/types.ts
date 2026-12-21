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
}

/** One editable item of an element, e.g. one bar of a bar chart. */
export interface ElementItem {
  id: string
  label: string
  value: number
}

/** The editable content of one element in one report. Copied from the template when the module is picked. */
export interface ElementContent {
  title: string
  purpose: string
  items: ElementItem[]
}

/** An element as the preview draws it: its template plus this report's content. */
export interface ReportElementView {
  element: ElementTemplate
  content: ElementContent
}

export type BuilderStep = 'template' | 'edit'

export interface ModuleTemplate {
  key: ModuleKey
  name: string
  question: string
  elements: ElementTemplate[]
}

/** A module picked into the report, with the element keys chosen for it. */
export interface ReportModule {
  key: ModuleKey
  elementKeys: string[]
  /** Content of every element of the module, keyed by element key (kept even when an element is unticked). */
  content: Record<string, ElementContent>
}

export interface ReportMeta {
  title: string
  status: string
  comparedWith: string
  language: string
  dataDate: string
  dataSource: string
}

export interface ModulePickerItem {
  key: ModuleKey
  name: string
  question: string
  /** 1-based position in the report, or null when not picked. */
  position: number | null
}

export interface PreviewItemView {
  key: ModuleKey
  name: string
  position: number
  isSelected: boolean
  isDragging: boolean
}

export interface ElementChoice {
  key: string
  title: string
  typeLabel: string
  checked: boolean
}

export interface SelectedModuleView {
  key: ModuleKey
  name: string
  position: number
  choices: ElementChoice[]
}

/** A row of "In this report" on the preview landing page: links to the module's preview. */
export interface LandingItem {
  key: ModuleKey
  name: string
  question: string
  position: number
  elementCount: number
  to: string
}

export interface ModuleNavLink {
  name: string
  position: number
  to: string
}

export interface ModulePreviewView {
  key: ModuleKey
  name: string
  question: string
  position: number
  elements: ReportElementView[]
}

export type Language = 'en' | 'ka'

export type PreviewDevice = 'phone' | 'desktop'

/** Company info at the top of the preview landing page. */
export interface ReportCover {
  clientMark: string
  title: string
  comparison: string
  dataSource: string
}
