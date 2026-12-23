import type { ElementTemplate, ElementType, ModuleKey, ModuleTemplate, Report } from '@/pages/Builder/types'

/** Header row above the left column (workspace or chat). Fixed height so both steps line up. */
export const COLUMN_HEADER = 'flex h-9 items-center justify-between gap-2 px-1'

/** The report being built (sample data until the report tables exist). */
export const REPORT: Report = {
  clientMark: 'EE',
  title: 'EE · October 2026',
  status: 'Draft · version 1',
  comparedWith: 'September 2026',
  language: 'English',
  dataDate: 'Nov 5, 2026',
  dataSource: 'Sample data',
  url: 'reports.redberry.international/ee-october-2026',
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
export const MODULE_TEMPLATES: ModuleTemplate[] = [
  {
    key: 'overview',
    name: 'Overview',
    question: 'How did the period go, and what changed?',
    elements: [
      { key: 'overview.kpis', type: 'kpi_cards', title: 'North Star and headline KPIs', purpose: 'The headline numbers of the period, with change and target status.', metrics: ['orders', 'revenue', 'spend', 'cost_per_order'] },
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
      { key: 'campaigns.kpis', type: 'kpi_cards', title: 'Campaign KPIs', purpose: 'Totals across all campaigns.', metrics: ['spend', 'orders', 'cost_per_order', 'roas'] },
      {
        key: 'campaigns.concentration',
        type: 'bar_chart',
        title: 'Spend concentration',
        purpose: 'Which campaigns took most of the budget.',
        bars: [
            { id: 'c1', label: 'iPhone16 Prospecting', value: 4300 },
            { id: 'c2', label: 'Galaxy Retargeting', value: 3900 },
            { id: 'c3', label: 'Awareness Brand', value: 2800 },
            { id: 'c4', label: 'Other campaigns', value: 1400 },
        ],
      },
      { key: 'campaigns.table', type: 'table', title: 'Campaign table', purpose: 'Every campaign with spend, sorted by spend.' },
    ],
  },
  {
    key: 'demographics',
    name: 'Demographics and geography',
    question: 'Who and where are the people we reach and convert?',
    elements: [
      { key: 'demographics.grid', type: 'heat_map', title: 'Age by gender', purpose: 'Who we reach and convert, by age and gender.' },
      {
        key: 'demographics.regions',
        type: 'bar_chart',
        title: 'Top regions',
        purpose: 'Where the spend went, by region.',
        bars: [
            { id: 'r1', label: 'Tbilisi', value: 6200 },
            { id: 'r2', label: 'Batumi', value: 1900 },
            { id: 'r3', label: 'Kutaisi', value: 1100 },
            { id: 'r4', label: 'Rustavi', value: 640 },
        ],
      },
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

export const MODULE_TEMPLATE_BY_KEY = Object.fromEntries(MODULE_TEMPLATES.map((module) => [module.key, module])) as Record<
  ModuleKey,
  ModuleTemplate
>

/** Every element template of every module, by element key (element keys are unique across modules). */
export const ELEMENT_TEMPLATE_BY_KEY = Object.fromEntries(
  MODULE_TEMPLATES.flatMap((module) => module.elements).map((element) => [element.key, element]),
) as Record<string, ElementTemplate>
