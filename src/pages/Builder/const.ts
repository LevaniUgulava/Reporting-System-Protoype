import type { IconName } from '@/types/icon'
import type {
  BuilderStep,
  ElementItem,
  ElementType,
  ModuleKey,
  ModuleTemplate,
  PreviewDevice,
  ReportCover,
  ReportMeta,
} from '@/pages/Builder/types'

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
      { key: 'overview.kpis', type: 'kpi_cards', title: 'North Star and headline KPIs', purpose: 'The headline numbers of the period, with change and target status.' },
      { key: 'overview.results', type: 'side_by_side_bars', title: 'Business results and ad-attributed results', purpose: 'Business results next to what the ad platforms report, shown side by side, never added.' },
      { key: 'overview.trend', type: 'line_chart', title: 'Spend against result', purpose: 'How spend and the main result moved through the period.' },
      { key: 'overview.mix', type: 'stacked_bar', title: 'Channel mix', purpose: 'Share of spend and result per channel.' },
      { key: 'overview.summary', type: 'table', title: 'One summary row per module', purpose: 'One row per module of this report.' },
      { key: 'overview.note', type: 'note', title: 'Team notes and data notes', purpose: 'What happened, what we do next, and what data is missing.' },
    ],
  },
  {
    key: 'campaigns',
    name: 'Campaigns',
    question: 'Which campaigns moved the numbers?',
    elements: [
      { key: 'campaigns.kpis', type: 'kpi_cards', title: 'Campaign KPIs', purpose: 'Totals across all campaigns.' },
      { key: 'campaigns.concentration', type: 'bar_chart', title: 'Spend concentration', purpose: 'Which campaigns took most of the budget.' },
      { key: 'campaigns.table', type: 'table', title: 'Campaign table', purpose: 'Every campaign with spend, sorted by spend.' },
    ],
  },
  {
    key: 'demographics',
    name: 'Demographics and geography',
    question: 'Who and where are the people we reach and convert?',
    elements: [
      { key: 'demographics.grid', type: 'heat_map', title: 'Age by gender', purpose: 'Who we reach and convert, by age and gender.' },
      { key: 'demographics.regions', type: 'bar_chart', title: 'Top regions', purpose: 'Where the spend went, by region.' },
      { key: 'demographics.detail', type: 'table', title: 'Detail', purpose: 'Every segment with spend, reach and orders.' },
    ],
  },
  {
    key: 'funnel',
    name: 'Funnel',
    question: 'Where do people drop between the ad and the outcome?',
    elements: [
      { key: 'funnel.ads', type: 'funnel_chart', title: 'Ad platform', purpose: 'From impression to conversion, as the ad platforms count it.' },
      { key: 'funnel.site', type: 'funnel_chart', title: 'Site or app', purpose: 'From visit to purchase on the site or app.' },
      { key: 'funnel.stages', type: 'table', title: 'Stage table', purpose: 'Each stage with volume, step rate and change.' },
    ],
  },
  {
    key: 'app',
    name: 'App and subscriptions',
    question: 'Are installs turning into active, paying users?',
    elements: [
      { key: 'app.installs', type: 'column_chart', title: 'Installs by month', purpose: 'Installs per month over the last year.' },
      { key: 'app.paying', type: 'funnel_chart', title: 'From install to paying', purpose: 'How many installs became registered and paying users.' },
      { key: 'app.campaigns', type: 'table', title: 'App campaigns', purpose: 'App campaigns with spend, installs and cost per install.' },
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

/** Default items copied into a report when its module is picked, keyed by element key. */
export const DEFAULT_ELEMENT_ITEMS: Record<string, ElementItem[]> = {
  'campaigns.concentration': [
    { id: 'c1', label: 'iPhone16 Prospecting', value: 4300 },
    { id: 'c2', label: 'Galaxy Retargeting', value: 3900 },
    { id: 'c3', label: 'Awareness Brand', value: 2800 },
    { id: 'c4', label: 'Other campaigns', value: 1400 },
  ],
  'demographics.regions': [
    { id: 'r1', label: 'Tbilisi', value: 6200 },
    { id: 'r2', label: 'Batumi', value: 1900 },
    { id: 'r3', label: 'Kutaisi', value: 1100 },
    { id: 'r4', label: 'Rustavi', value: 640 },
  ],
}

export const BUILDER_STEPS: { id: BuilderStep; number: number; label: string }[] = [
  { id: 'template', number: 1, label: 'Choose template' },
  { id: 'edit', number: 2, label: 'Edit' },
]
