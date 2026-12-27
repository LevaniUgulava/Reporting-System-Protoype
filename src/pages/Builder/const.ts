import type { ElementTemplate, ElementType, ModuleKey, ModuleTemplate, Platform, Report } from '@/pages/Builder/types'

/** Header row above the left column (workspace or chat). Fixed height so both steps line up. */
export const COLUMN_HEADER = 'flex h-9 items-center justify-between gap-2 px-1'

/** A new report. Name, period and comparison are chosen in the first step; the rest is sample data until the report tables exist. */
export const NEW_REPORT: Report = {
  clientMark: 'EE',
  title: 'EE · October 2026',
  period: { from: '2026-10-01', to: '2026-10-31' },
  comparison: { type: 'previous' },
  filters: [],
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
  definitions: 'Definitions',
}

/** Module templates 01–18 of the Notion Module Library, in its order. */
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
    key: 'goals',
    name: 'Goals and objectives',
    question: 'Is each objective delivering the result it was bought for?',
    elements: [
      { key: 'goals.kpis', type: 'kpi_cards', title: 'Goal KPIs', purpose: 'Totals across all goals.', metrics: ['spend', 'impressions', 'clicks', 'orders'] },
      { key: 'goals.spend', type: 'bar_chart', title: 'Spend by goal', purpose: 'How the budget was divided between the goals.', metrics: ['spend'], groupBy: 'goal' },
      { key: 'goals.result', type: 'bar_chart', title: 'Result by goal', purpose: 'Which goals brought the orders.', metrics: ['orders'], groupBy: 'goal' },
      { key: 'goals.campaigns', type: 'table', title: 'Campaigns in these goals', purpose: 'Each campaign with its spend and result.', metrics: ['spend', 'orders', 'cost_per_order'], groupBy: 'campaign' },
    ],
  },
  {
    key: 'channels',
    name: 'Channels',
    question: 'Which channels carry the result, and at what cost?',
    elements: [
      { key: 'channels.mix', type: 'stacked_bar', title: 'Share of spend and result', purpose: 'What each channel cost next to what it brought.', metrics: ['spend', 'orders'], groupBy: 'channel' },
      { key: 'channels.trend', type: 'line_chart', title: 'Spend by channel over time', purpose: 'How the spend of each channel moved through the period.', metrics: ['spend'], groupBy: 'day', splitBy: 'channel' },
      { key: 'channels.table', type: 'table', title: 'Channel table', purpose: 'Each channel keeps its own attributed result.', metrics: ['spend', 'impressions', 'clicks', 'orders', 'cost_per_order'], groupBy: 'channel' },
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
    key: 'audiences',
    name: 'Audiences',
    question: 'Which audiences respond, and which waste budget?',
    elements: [
      { key: 'audiences.kpis', type: 'kpi_cards', title: 'Audience KPIs', purpose: 'Totals across all audiences.', metrics: ['reach', 'frequency', 'ctr', 'cost_per_order'] },
      { key: 'audiences.families', type: 'table', title: 'Audience families', purpose: 'Ad sets grouped by the family in their name.', metrics: ['spend', 'orders', 'cost_per_order', 'ctr'], groupBy: 'audience' },
      { key: 'audiences.ad_sets', type: 'table', title: 'Ad sets', purpose: 'Every ad set with its reach and result.', metrics: ['spend', 'reach', 'frequency', 'orders', 'cost_per_order'], groupBy: 'ad_set' },
    ],
  },
  {
    key: 'creatives',
    name: 'Ads and creatives',
    question: 'Which creatives work, where, and which are wearing out?',
    elements: [
      { key: 'creatives.gallery', type: 'creative_gallery', title: 'Creative gallery', purpose: 'The creatives with the most orders and their key numbers.', metrics: ['orders', 'cost_per_order', 'ctr'], groupBy: 'creative' },
      { key: 'creatives.placements', type: 'table', title: 'Where each creative ran', purpose: 'Each creative in the placements it ran in.', metrics: ['spend', 'orders', 'cost_per_order', 'ctr'], groupBy: 'creative_placement' },
    ],
  },
  {
    key: 'placements',
    name: 'Placements and devices',
    question: 'Where do the ads run, and where do results come from?',
    elements: [
      { key: 'placements.mix', type: 'stacked_bar', title: 'Mix by spend and by result', purpose: 'What each kind of placement cost next to what it brought.', metrics: ['spend', 'orders'], groupBy: 'placement_type' },
      { key: 'placements.result', type: 'bar_chart', title: 'Result by placement', purpose: 'Which placements brought the orders.', metrics: ['orders'], groupBy: 'placement' },
      { key: 'placements.table', type: 'table', title: 'Placement table', purpose: 'Every placement with its cost and result.', metrics: ['spend', 'ctr', 'orders', 'cost_per_order'], groupBy: 'placement' },
    ],
  },
  {
    key: 'demographics',
    name: 'Demographics and geography',
    question: 'Who and where are the people we reach and convert?',
    elements: [
      { key: 'demographics.grid', type: 'heat_map', title: 'Age by gender', purpose: 'Who we reach and convert, by age and gender.', metrics: ['orders'], groupBy: 'age', splitBy: 'gender' },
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
    key: 'timing',
    name: 'Timing',
    question: 'When do people respond and buy?',
    elements: [
      { key: 'timing.days', type: 'line_chart', title: 'Spend and result by day', purpose: 'The daily pulse of spend and orders.', metrics: ['spend', 'orders'], groupBy: 'day' },
      { key: 'timing.grid', type: 'heat_map', title: 'Orders by weekday and hour', purpose: 'When people order. The darker the cell, the more orders.', metrics: ['orders'], groupBy: 'hour', splitBy: 'weekday' },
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
    key: 'revenue',
    name: 'Revenue and sales',
    question: 'What did the business sell, and how much of it can we tie to ads?',
    elements: [
      { key: 'revenue.months', type: 'column_chart', title: 'Revenue by month', purpose: 'Revenue per month over the last year.', metrics: ['revenue'], groupBy: 'month' },
      { key: 'revenue.categories', type: 'table', title: 'By category', purpose: 'Orders, revenue and average order value per category.', metrics: ['orders', 'revenue', 'aov'], groupBy: 'category' },
    ],
  },
  {
    key: 'leads',
    name: 'Leads and pipeline',
    question: 'How many leads became real opportunities, and what did each cost?',
    elements: [
      { key: 'leads.pipeline', type: 'funnel_chart', title: 'Pipeline', purpose: 'From a new lead to a signed deal, from the CRM.', metrics: ['volume'], groupBy: 'lead_stage' },
      { key: 'leads.campaigns', type: 'table', title: 'Quality by campaign', purpose: 'Which campaigns bring leads that qualify.', metrics: ['leads', 'qualified_leads', 'qualification_rate', 'cost_per_lead', 'cost_per_qualified_lead'], groupBy: 'campaign' },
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
  {
    key: 'impact',
    name: 'Impact',
    question: 'How much of the business result came from our advertising?',
    elements: [
      { key: 'impact.comparison', type: 'side_by_side_bars', title: 'Our ads against the business total', purpose: 'What the ad platforms credit to the ads, next to everything the business sold.', metrics: ['orders', 'revenue', 'installs', 'registrations'] },
      { key: 'impact.share', type: 'table', title: 'Share of total', purpose: 'Our share of each outcome, and total spend per outcome.', metrics: ['attributed_result', 'business_total', 'share_of_total', 'blended_cost'], groupBy: 'outcome' },
      { key: 'impact.note', type: 'note', title: 'Attribution note', purpose: 'How the results are credited, and the limits.', notes: [
        { title: 'How we count', text: 'Meta counts an order when it comes within 7 days of a click or 1 day of a view. The business total comes from the client’s own data. The two count differently, so the share is a guide, not an exact split.' },
      ] },
    ],
  },
  {
    key: 'budget',
    name: 'Budget and pacing',
    question: 'Did we spend what was planned, where it was planned?',
    elements: [
      { key: 'budget.channels', type: 'side_by_side_bars', title: 'Planned and actual by channel', purpose: 'The media plan next to what was spent.', metrics: ['planned_spend', 'spend'], groupBy: 'channel' },
      { key: 'budget.targets', type: 'table', title: 'Targets', purpose: 'Targets of the period against what was reached.', metrics: ['target', 'actual', 'against_target'], groupBy: 'target' },
    ],
  },
  {
    key: 'organic',
    name: 'Organic social',
    question: 'What did our own channels do next to paid?',
    elements: [
      { key: 'organic.posts_gallery', type: 'creative_gallery', title: 'Best posts', purpose: 'The posts people engaged with the most.', metrics: ['engagements', 'organic_reach'], groupBy: 'post' },
      { key: 'organic.posts', type: 'table', title: 'Posts', purpose: 'Every post with its reach and engagement.', metrics: ['organic_reach', 'engagements', 'engagement_rate'], groupBy: 'post' },
    ],
  },
  {
    key: 'search',
    name: 'Search',
    question: 'What are people searching for, and are we there?',
    elements: [
      { key: 'search.terms', type: 'bar_chart', title: 'Top search terms', purpose: 'The search terms that brought the most clicks.', metrics: ['clicks'], groupBy: 'search_term' },
      { key: 'search.keywords', type: 'table', title: 'Keywords', purpose: 'Keywords with their cost, result and impression share.', metrics: ['spend', 'clicks', 'cpc', 'orders', 'impression_share'], groupBy: 'keyword' },
    ],
  },
  {
    key: 'notes',
    name: 'Notes, definitions and sources',
    question: 'What does the team want the client to know, and what does each number mean?',
    elements: [
      { key: 'notes.happened', type: 'note', title: 'What happened', purpose: 'Written by the team.', notes: [
        { title: 'What happened', text: 'Orders grew 6.4% while spend fell 1.9%.' },
      ] },
      { key: 'notes.next', type: 'note', title: 'What we do next', purpose: 'Written by the team.', notes: [
        { title: 'What we do next', text: 'Test two new creatives for iPhone16 Prospecting.' },
      ] },
      { key: 'notes.definitions', type: 'definitions', title: 'Definitions and sources', purpose: 'What each number means and where it comes from.', metrics: ['orders', 'revenue', 'spend', 'cost_per_order', 'reach'] },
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
