import type { ElementTemplate, ElementType, ModuleKey, ModuleTemplate, Platform, Report } from '@/pages/Builder/types'

/** Header row above the left column (workspace or chat). Fixed height so both steps line up. */
export const COLUMN_HEADER = 'flex h-9 items-center justify-between gap-2 px-1'

/** A new report. Name, period and comparison are chosen in the first step; the rest is sample data until the report tables exist. */
export const NEW_REPORT: Report = {
  clientMark: 'EE',
  title: 'EE · October 2026',
  period: { from: '2026-10-01', to: '2026-10-31' },
  comparison: { type: 'previous' },
  language: 'English',
  dataDate: '2026-11-05',
  dataSource: 'Sample data',
  slug: null,
  status: 'draft',
}

/** Platform tags of an element, in the order shown. */
export const PLATFORM_LABELS: Record<Platform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  google_ads: 'Google Ads',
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
      { key: 'overview.results', type: 'side_by_side_bars', title: 'Business results and ad-attributed results', purpose: 'Business results next to what the ad platforms report, shown side by side, never added.', metrics: ['orders', 'revenue', 'installs'] },
      { key: 'overview.trend', type: 'line_chart', title: 'Spend against result', purpose: 'How spend and the main result moved through the period.', metrics: ['spend', 'orders'], groupBy: 'day' },
      { key: 'overview.mix', type: 'stacked_bar', title: 'Channel mix', purpose: 'Share of spend and result per channel.', metrics: ['spend', 'orders', 'revenue'], groupBy: 'channel' },
      { key: 'overview.summary', type: 'table', title: 'One summary row per module', purpose: 'One row per module of this report.', metrics: ['spend', 'result', 'change'], groupBy: 'module', hiddenRows: ['Demographics and geography'] },
      { key: 'overview.note', type: 'note', title: 'Team notes and data notes', purpose: 'What happened, what we do next, and what data is missing.', notes: [
        { title: 'What happened', text: 'Orders grew 6.4% while spend fell 1.9%, so each order cost 8% less than in September.' },
        { title: 'What we do next', text: 'Move part of the Awareness Brand budget to iPhone16 Prospecting and test two new creatives.' },
        { title: 'Data notes', text: 'Google Ads has no data for October 14. No target is set for registrations.' },
      ] },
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
        metrics: ['spend'],
        groupBy: 'campaign',
      },
      { key: 'campaigns.table', type: 'table', title: 'Campaign table', purpose: 'Top campaigns, sorted by spend.', metrics: ['spend', 'orders', 'cost_per_order'], groupBy: 'campaign', hiddenRows: ['Accessories Sale', 'Store Traffic'] },
    ],
  },
  {
    key: 'demographics',
    name: 'Demographics and geography',
    question: 'Who and where are the people we reach and convert?',
    elements: [
      { key: 'demographics.grid', type: 'heat_map', title: 'Age by gender', purpose: 'Who we reach and convert, by age and gender.', metrics: ['orders'], groupBy: 'segment' },
      {
        key: 'demographics.regions',
        type: 'bar_chart',
        title: 'Top regions',
        purpose: 'Where the spend went, by region.',
        metrics: ['spend'],
        groupBy: 'region',
      },
      { key: 'demographics.detail', type: 'table', title: 'Detail', purpose: 'Top segments with spend, reach and orders.', metrics: ['spend', 'reach', 'orders'], groupBy: 'segment', hiddenRows: ['Men 35–44', 'Women 18–24', 'Men 18–24', 'Women 45–54', 'Men 45–54', 'Women 55+', 'Men 55+'] },
    ],
  },
  {
    key: 'funnel',
    name: 'Funnel',
    question: 'Where do people drop between the ad and the outcome?',
    elements: [
      { key: 'funnel.ads', type: 'funnel_chart', title: 'Ad platform', purpose: 'From impression to conversion, as the ad platforms count it.', metrics: ['volume'], groupBy: 'ad_stage' },
      { key: 'funnel.site', type: 'funnel_chart', title: 'Site or app', purpose: 'From viewing an item to purchase on the site or app.', metrics: ['volume'], groupBy: 'stage' },
      { key: 'funnel.stages', type: 'table', title: 'Stage table', purpose: 'Each stage with volume, step rate and change.', metrics: ['volume', 'step_rate', 'change'], groupBy: 'stage' },
    ],
  },
  {
    key: 'app',
    name: 'App and subscriptions',
    question: 'Are installs turning into active, paying users?',
    elements: [
      { key: 'app.kpis', type: 'kpi_cards', title: 'App KPIs', purpose: 'Installs, what they cost, and how many people registered and paid.', metrics: ['installs', 'cost_per_install', 'registrations', 'paying_users'] },
      { key: 'app.installs', type: 'column_chart', title: 'Installs by month', purpose: 'Installs per month over the last year.', metrics: ['installs'], groupBy: 'month' },
      { key: 'app.paying', type: 'funnel_chart', title: 'From install to paying', purpose: 'How many installs became registered and paying users.', metrics: ['volume'], groupBy: 'app_stage' },
      { key: 'app.campaigns', type: 'table', title: 'App campaigns', purpose: 'App campaigns with spend, installs and cost per install.', metrics: ['spend', 'installs', 'cost_per_install'], groupBy: 'app_campaign' },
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
