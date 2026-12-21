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
}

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
  elements: ElementTemplate[]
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
