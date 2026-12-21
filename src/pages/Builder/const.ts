import type { IconName } from '@/types/icon'
import type { ElementType, ModuleKey, ModuleTemplate, PreviewDevice, ReportCover, ReportMeta } from '@/pages/Builder/types'

/** Sample data until the report tables and MetricQueryService exist. */
export const REPORT_META: ReportMeta = {
  title: 'EE · October 2026 report',
  status: 'Draft · version 1',
  comparedWith: 'September 2026',
  language: 'English',
  dataDate: 'Nov 5, 2026',
  dataSource: 'Sample data',
}

export const ELEMENT_TYPE_LABELS: Record<ElementType, string> = {
  kpi_cards: 'KPI cards',
  table: 'Table',
  bar_chart: 'Bar chart',
  line_chart: 'Line chart',
  stacked_bar: 'Stacked bar',
  side_by_side_bars: 'Side-by-side bars',
  funnel_chart: 'Funnel chart',
  column_chart: 'Column chart',
  creative_gallery: 'Creative gallery',
  heat_map: 'Heat map',
  note: 'Note',
}

/** Module templates for the prototype: a subset of the Notion Module Library. */
export const MODULES: ModuleTemplate[] = [
  {
    key: 'overview',
    name: 'Overview',
    question: 'How did the period go, and what changed?',
    elements: [
      { key: 'overview.kpis', type: 'kpi_cards', title: 'North Star and headline KPIs' },
      { key: 'overview.results', type: 'side_by_side_bars', title: 'Business results and ad-attributed results' },
      { key: 'overview.trend', type: 'line_chart', title: 'Spend against result' },
      { key: 'overview.mix', type: 'stacked_bar', title: 'Channel mix' },
      { key: 'overview.summary', type: 'table', title: 'One summary row per module' },
      { key: 'overview.note', type: 'note', title: 'Team notes and data notes' },
    ],
  },
  {
    key: 'campaigns',
    name: 'Campaigns',
    question: 'Which campaigns moved the numbers?',
    elements: [
      { key: 'campaigns.kpis', type: 'kpi_cards', title: 'Campaign KPIs' },
      { key: 'campaigns.concentration', type: 'bar_chart', title: 'Spend concentration' },
      { key: 'campaigns.table', type: 'table', title: 'Campaign table' },
    ],
  },
  {
    key: 'demographics',
    name: 'Demographics and geography',
    question: 'Who and where are the people we reach and convert?',
    elements: [
      { key: 'demographics.grid', type: 'heat_map', title: 'Age by gender' },
      { key: 'demographics.regions', type: 'bar_chart', title: 'Top regions' },
      { key: 'demographics.detail', type: 'table', title: 'Detail' },
    ],
  },
  {
    key: 'funnel',
    name: 'Funnel',
    question: 'Where do people drop between the ad and the outcome?',
    elements: [
      { key: 'funnel.ads', type: 'funnel_chart', title: 'Ad platform' },
      { key: 'funnel.site', type: 'funnel_chart', title: 'Site or app' },
      { key: 'funnel.stages', type: 'table', title: 'Stage table' },
    ],
  },
  {
    key: 'app',
    name: 'App and subscriptions',
    question: 'Are installs turning into active, paying users?',
    elements: [
      { key: 'app.installs', type: 'column_chart', title: 'Installs by month' },
      { key: 'app.paying', type: 'funnel_chart', title: 'From install to paying' },
      { key: 'app.campaigns', type: 'table', title: 'App campaigns' },
    ],
  },
]

export const MODULE_BY_KEY = Object.fromEntries(MODULES.map((module) => [module.key, module])) as Record<
  ModuleKey,
  ModuleTemplate
>

/** Company info shown at the top of the preview landing page (sample data, from the Hosted report design). */
export const REPORT_COVER: ReportCover = {
  clientMark: 'EE',
  title: 'EE · October 2026',
  comparison: 'Compared with September 2026 · Data date Nov 5, 2026',
  dataSource: 'Sample data',
}

export const PREVIEW_DEVICES: { id: PreviewDevice; label: string; icon: IconName }[] = [
  { id: 'phone', label: 'Phone', icon: 'phone' },
  { id: 'desktop', label: 'Desktop', icon: 'desktop' },
]

/** Builder columns: the preview gets the wide column in desktop mode. */
export const BUILDER_GRID: Record<PreviewDevice, string> = {
  phone: 'xl:grid-cols-[minmax(0,1fr)_420px]',
  desktop: 'xl:grid-cols-[minmax(320px,0.75fr)_minmax(0,1.5fr)]',
}

/** Fake address shown in the desktop browser frame. */
export const PREVIEW_URL = 'reports.redberry.international/ee-october-2026'
