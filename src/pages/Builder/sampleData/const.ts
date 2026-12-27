import { METRICS } from '@/pages/Builder/metricDictionary/const'
import type { GroupTotals, MetricOption, StageSample, Totals } from '@/pages/Builder/sampleData/types'
import type { GroupBy, MetricKey, Platform, StageGroup } from '@/pages/Builder/types'

/**
 * Sample numbers for KPI cards, bar charts and tables. The backend will return these later;
 * nothing here is saved in the report.
 */

/**
 * Totals per platform. Meta is more than Facebook + Instagram: ads also run in
 * other Meta placements. Reach counts people, so it is never added up, and Google Ads doesn't have it.
 */
export const TOTALS: Record<'all' | 'meta' | Platform, Totals> = {
  all: { spend: 12400, orders: 1000, revenue: 85000, reach: 225000, installs: 8100, appSpend: 3200, registrations: 4900, payingUsers: 1650, volume: 48200, impressions: 1240000, reachImpressions: 860000, clicks: 31000, videoViews: 186000, plannedSpend: 13000, leads: 240, qualifiedLeads: 110, visits: 62, deals: 28, dealValue: 58800 },
  meta: { spend: 7900, orders: 620, revenue: 52700, reach: 225000, installs: 4600, appSpend: 1900, registrations: 2780, payingUsers: 935, volume: 29900, impressions: 860000, reachImpressions: 860000, clicks: 17800, videoViews: 142000, plannedSpend: 8000, leads: 150, qualifiedLeads: 66, visits: 37, deals: 16, dealValue: 33600 },
  facebook: { spend: 4300, orders: 330, revenue: 28000, reach: 140000, installs: 2150, appSpend: 950, registrations: 1290, payingUsers: 430, volume: 16400, impressions: 440000, reachImpressions: 440000, clicks: 9300, videoViews: 61000, plannedSpend: 4400, leads: 82, qualifiedLeads: 36, visits: 20, deals: 9, dealValue: 18900 },
  instagram: { spend: 3400, orders: 280, revenue: 23900, reach: 118000, installs: 2400, appSpend: 920, registrations: 1460, payingUsers: 490, volume: 13100, impressions: 385000, reachImpressions: 385000, clicks: 7600, videoViews: 78000, plannedSpend: 3400, leads: 64, qualifiedLeads: 28, visits: 16, deals: 6, dealValue: 12600 },
  google_ads: { spend: 4500, orders: 380, revenue: 32300, installs: 3500, appSpend: 1300, registrations: 2120, payingUsers: 715, volume: 18300, impressions: 380000, clicks: 13200, videoViews: 44000, plannedSpend: 5000, leads: 90, qualifiedLeads: 44, visits: 25, deals: 12, dealValue: 25200 },
}

/** People reached on Facebook or Instagram: less than the two added, because some people use both. */
export const FACEBOOK_AND_INSTAGRAM_REACH = 222000

/** Change against the compared period. The same for every platform and period in the sample. */
export const METRIC_CHANGES: Partial<Record<MetricKey, string>> = {
  orders: 'up 6.4%',
  revenue: 'up 4.1%',
  spend: 'down 1.9%',
  cost_per_order: 'down 8.0%',
  roas: 'up 6.1%',
  aov: 'down 2.2%',
  reach: 'up 3.2%',
  installs: 'up 12.0%',
  cost_per_install: 'down 5.0%',
  registrations: 'up 9.3%',
  paying_users: 'up 7.1%',
  impressions: 'up 4.2%',
  clicks: 'up 2.7%',
  ctr: 'down 1.4%',
  cpc: 'down 4.5%',
  cpm: 'down 5.9%',
  frequency: 'up 1.0%',
  video_views: 'up 8.5%',
  leads: 'up 5.3%',
  qualified_leads: 'up 7.8%',
  deals: 'up 3.7%',
}

/** Metrics to choose from in the edit popovers. */
export const METRIC_OPTIONS: MetricOption[] = Object.values(METRICS).map((metric) => ({ id: metric.key, label: metric.nameEn }))

export const AGES = ['18–24', '25–34', '35–44', '45–54', '55+']
export const GENDERS = ['Women', 'Men']

/** Group label of the "Age and gender" split, e.g. "Women 25–34". */
export const getSegmentLabel = (gender: string, age: string) => `${gender} ${age}`

/** Together they are the period totals. */
export const AGE_GENDER: { age: string; gender: string; totals: Totals }[] = [
  { age: '18–24', gender: 'Women', totals: { spend: 500, reach: 12000, orders: 30 } },
  { age: '18–24', gender: 'Men', totals: { spend: 450, reach: 11000, orders: 25 } },
  { age: '25–34', gender: 'Women', totals: { spend: 3100, reach: 52000, orders: 290 } },
  { age: '25–34', gender: 'Men', totals: { spend: 2900, reach: 49500, orders: 260 } },
  { age: '35–44', gender: 'Women', totals: { spend: 2200, reach: 38200, orders: 180 } },
  { age: '35–44', gender: 'Men', totals: { spend: 1900, reach: 35300, orders: 150 } },
  { age: '45–54', gender: 'Women', totals: { spend: 450, reach: 9500, orders: 22 } },
  { age: '45–54', gender: 'Men', totals: { spend: 400, reach: 8500, orders: 18 } },
  { age: '55+', gender: 'Women', totals: { spend: 270, reach: 5000, orders: 14 } },
  { age: '55+', gender: 'Men', totals: { spend: 230, reach: 4000, orders: 11 } },
]

/** From the client's own data: everything the business sold, not only what the ads brought. No platform filter applies. */
export const BUSINESS_TOTALS: Partial<Record<MetricKey, number>> = {
  orders: 2050,
  revenue: 174250,
  installs: 11200,
  registrations: 7400,
  paying_users: 2600,
}

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
/** Two hours each, so the grid fits a phone. */
export const HOURS = ['0–2', '2–4', '4–6', '6–8', '8–10', '10–12', '12–14', '14–16', '16–18', '18–20', '20–22', '22–24']

/** How busy each weekday and hour is, compared with the others. */
const WEEKDAY_WEIGHTS = [9, 9, 10, 11, 14, 13, 10]
const HOUR_WEIGHTS = [3, 1, 1, 2, 5, 9, 13, 14, 15, 18, 14, 7]

/** Splits `total` by the weights into whole numbers that add up to exactly `total`. */
const splitByWeight = (total: number, weights: number[]) => {
  const sum = weights.reduce((a, b) => a + b, 0)
  const upTo = (index: number) => Math.round((total * weights.slice(0, index).reduce((a, b) => a + b, 0)) / sum)
  return weights.map((_, index) => upTo(index + 1) - upTo(index))
}

const getWeekdayHours = (): { weekday: string; hour: string; totals: Totals }[] => {
  const cells = WEEKDAYS.flatMap((weekday, day) =>
    HOURS.map((hour, index) => ({ weekday, hour, weight: WEEKDAY_WEIGHTS[day] * HOUR_WEIGHTS[index] })),
  )
  const weights = cells.map((cell) => cell.weight)
  const orders = splitByWeight(TOTALS.all.orders ?? 0, weights)
  const spend = splitByWeight(TOTALS.all.spend ?? 0, weights)
  return cells.map(({ weekday, hour }, index) => ({ weekday, hour, totals: { orders: orders[index], spend: spend[index] } }))
}

/** Together they are the period totals. */
export const WEEKDAY_HOURS = getWeekdayHours()

/** The part of a group that the second split has no name for, e.g. smaller cities. */
export const OTHER_PART = 'Other'

/** The placements that belong to each type. */
export const PLACEMENT_TYPES: Record<string, string[]> = {
  Feeds: ['Facebook Feed', 'Instagram Feed'],
  'Stories and Reels': ['Facebook Reels', 'Instagram Reels', 'Instagram Stories'],
  Search: ['Google Search'],
  Video: ['YouTube'],
  Display: ['Google Display', 'Audience Network'],
}

/** From the media plan, for the whole report. No target is set for registrations. */
export const TARGETS = { orders: 950, revenue: 82000, spend: 13000, cost_per_order: 13.68 }

/** Unfiltered numbers per group. Not every metric exists for every split (e.g. no reach per month). */
export const GROUP_TOTALS: Record<
  Exclude<GroupBy, 'channel' | 'platform' | 'placement_type' | 'age' | 'gender' | 'weekday' | 'hour' | StageGroup | 'module' | 'outcome' | 'target'>,
  GroupTotals[]
> = {
  day: [
    { label: '1 Oct', totals: { spend: 390, orders: 27, revenue: 2295, installs: 240 } },
    { label: '2 Oct', totals: { spend: 430, orders: 36, revenue: 3060, installs: 280 } },
    { label: '3 Oct', totals: { spend: 470, orders: 38, revenue: 3230, installs: 310 } },
    { label: '4 Oct', totals: { spend: 430, orders: 33, revenue: 2805, installs: 250 } },
    { label: '5 Oct', totals: { spend: 310, orders: 24, revenue: 2040, installs: 190 } },
    { label: '6 Oct', totals: { spend: 310, orders: 25, revenue: 2125, installs: 190 } },
    { label: '7 Oct', totals: { spend: 410, orders: 29, revenue: 2465, installs: 250 } },
    { label: '8 Oct', totals: { spend: 420, orders: 33, revenue: 2805, installs: 260 } },
    { label: '9 Oct', totals: { spend: 470, orders: 37, revenue: 3145, installs: 270 } },
    { label: '10 Oct', totals: { spend: 460, orders: 37, revenue: 3145, installs: 290 } },
    { label: '11 Oct', totals: { spend: 450, orders: 34, revenue: 2890, installs: 260 } },
    { label: '12 Oct', totals: { spend: 320, orders: 26, revenue: 2210, installs: 210 } },
    { label: '13 Oct', totals: { spend: 300, orders: 24, revenue: 2040, installs: 180 } },
    { label: '14 Oct', totals: { spend: 360, orders: 28, revenue: 2380, installs: 250 } },
    { label: '15 Oct', totals: { spend: 380, orders: 31, revenue: 2635, installs: 280 } },
    { label: '16 Oct', totals: { spend: 470, orders: 38, revenue: 3230, installs: 320 } },
    { label: '17 Oct', totals: { spend: 490, orders: 35, revenue: 2975, installs: 320 } },
    { label: '18 Oct', totals: { spend: 460, orders: 33, revenue: 2805, installs: 310 } },
    { label: '19 Oct', totals: { spend: 340, orders: 28, revenue: 2380, installs: 200 } },
    { label: '20 Oct', totals: { spend: 300, orders: 25, revenue: 2125, installs: 200 } },
    { label: '21 Oct', totals: { spend: 370, orders: 32, revenue: 2720, installs: 270 } },
    { label: '22 Oct', totals: { spend: 400, orders: 33, revenue: 2805, installs: 280 } },
    { label: '23 Oct', totals: { spend: 460, orders: 36, revenue: 3060, installs: 290 } },
    { label: '24 Oct', totals: { spend: 490, orders: 44, revenue: 3740, installs: 340 } },
    { label: '25 Oct', totals: { spend: 460, orders: 35, revenue: 2975, installs: 300 } },
    { label: '26 Oct', totals: { spend: 300, orders: 27, revenue: 2295, installs: 230 } },
    { label: '27 Oct', totals: { spend: 310, orders: 25, revenue: 2125, installs: 200 } },
    { label: '28 Oct', totals: { spend: 380, orders: 34, revenue: 2890, installs: 240 } },
    { label: '29 Oct', totals: { spend: 390, orders: 33, revenue: 2805, installs: 270 } },
    { label: '30 Oct', totals: { spend: 420, orders: 38, revenue: 3230, installs: 290 } },
    { label: '31 Oct', totals: { spend: 450, orders: 42, revenue: 3570, installs: 330 } },
  ],
  month: [
    { label: 'Nov', totals: { spend: 10900, orders: 790, revenue: 66000, installs: 2700 } },
    { label: 'Dec', totals: { spend: 13800, orders: 1120, revenue: 97500, installs: 3300 } },
    { label: 'Jan', totals: { spend: 9800, orders: 700, revenue: 58200, installs: 2550 } },
    { label: 'Feb', totals: { spend: 9900, orders: 730, revenue: 61000, installs: 2400 } },
    { label: 'Mar', totals: { spend: 10400, orders: 770, revenue: 64900, installs: 2100 } },
    { label: 'Apr', totals: { spend: 10700, orders: 800, revenue: 67300, installs: 2250 } },
    { label: 'May', totals: { spend: 10900, orders: 815, revenue: 68600, installs: 4200 } },
    { label: 'Jun', totals: { spend: 11000, orders: 840, revenue: 70500, installs: 5100 } },
    { label: 'Jul', totals: { spend: 11200, orders: 860, revenue: 72300, installs: 6150 } },
    { label: 'Aug', totals: { spend: 11900, orders: 905, revenue: 77800, installs: 6450 } },
    { label: 'Sep', totals: { spend: 12640, orders: 940, revenue: 81650, installs: 7230 } },
    { label: 'Oct', totals: { spend: 12400, orders: 1000, revenue: 85000, installs: 8100 } },
  ],
  campaign: [
    { label: 'iPhone16 Prospecting', totals: { spend: 4300, orders: 380, revenue: 34200, impressions: 460000, clicks: 10800, plannedSpend: 4200, leads: 96, qualifiedLeads: 48, deals: 13, dealValue: 27300 } },
    { label: 'Galaxy Retargeting', totals: { spend: 3900, orders: 340, revenue: 30600, impressions: 190000, clicks: 6400, plannedSpend: 4000, leads: 78, qualifiedLeads: 41, deals: 11, dealValue: 23100 } },
    { label: 'Awareness Brand', totals: { spend: 2800, orders: 150, revenue: 10200, impressions: 420000, clicks: 8600, plannedSpend: 3300, leads: 24, qualifiedLeads: 7, deals: 1, dealValue: 2100 } },
    { label: 'Accessories Sale', totals: { spend: 900, orders: 90, revenue: 7000, impressions: 60000, clicks: 2200, plannedSpend: 900, leads: 18, qualifiedLeads: 6, deals: 1, dealValue: 2100 } },
    { label: 'Store Traffic', totals: { spend: 500, orders: 40, revenue: 3000, impressions: 110000, clicks: 3000, plannedSpend: 600, leads: 24, qualifiedLeads: 8, deals: 2, dealValue: 4200 } },
  ],
  region: [
    { label: 'Tbilisi', totals: { spend: 6200, orders: 520, revenue: 45000 } },
    { label: 'Batumi', totals: { spend: 1900, orders: 150, revenue: 12400 } },
    { label: 'Kutaisi', totals: { spend: 1100, orders: 80, revenue: 6600 } },
    { label: 'Rustavi', totals: { spend: 640, orders: 45, revenue: 3700 } },
  ],
  segment: AGE_GENDER.map(({ age, gender, totals }) => ({ label: getSegmentLabel(gender, age), totals })),
  app_campaign: [
    { label: 'EE_APP_Installs_iOS', totals: { appSpend: 1700, installs: 3100, reach: 140000 } },
    { label: 'EE_APP_Installs_Android', totals: { appSpend: 1500, installs: 5000, reach: 190000 } },
  ],
  goal: [
    { label: 'Sales', totals: { spend: 9100, orders: 810, revenue: 71800, impressions: 710000, clicks: 19400 } },
    { label: 'Awareness', totals: { spend: 2800, orders: 150, revenue: 10200, impressions: 420000, clicks: 8600 } },
    { label: 'Traffic', totals: { spend: 500, orders: 40, revenue: 3000, impressions: 110000, clicks: 3000 } },
  ],
  audience: [
    { label: 'Prospecting', totals: { spend: 5400, orders: 340, revenue: 27300, impressions: 710000, clicks: 14700 } },
    { label: 'Retargeting', totals: { spend: 3200, orders: 305, revenue: 26350, impressions: 180000, clicks: 6300 } },
    { label: 'Lookalike', totals: { spend: 1700, orders: 190, revenue: 17100, impressions: 170000, clicks: 4700 } },
    { label: 'Customer list', totals: { spend: 1600, orders: 125, revenue: 11250, impressions: 70000, clicks: 2300 } },
    { label: 'Name not recognised', totals: { spend: 500, orders: 40, revenue: 3000, impressions: 110000, clicks: 3000 } },
  ],
  ad_set: [
    { label: 'iPhone16_Prospecting_Interests', totals: { spend: 2600, orders: 190, revenue: 17100, impressions: 290000, clicks: 6100, reachImpressions: 290000, reach: 92000 } },
    { label: 'iPhone16_Lookalike_Buyers', totals: { spend: 1700, orders: 190, revenue: 17100, impressions: 170000, clicks: 4700, reachImpressions: 170000, reach: 61000 } },
    { label: 'Galaxy_Retargeting_Visitors', totals: { spend: 2300, orders: 215, revenue: 19350, impressions: 120000, clicks: 4100, reachImpressions: 120000, reach: 28000 } },
    { label: 'Galaxy_CustomerList', totals: { spend: 1600, orders: 125, revenue: 11250, impressions: 70000, clicks: 2300, reachImpressions: 70000, reach: 15000 } },
    { label: 'Brand_Prospecting_Broad', totals: { spend: 2800, orders: 150, revenue: 10200, impressions: 420000, clicks: 8600, reachImpressions: 420000, reach: 130000 } },
    { label: 'Accessories_Retargeting_Cart', totals: { spend: 900, orders: 90, revenue: 7000, impressions: 60000, clicks: 2200, reachImpressions: 60000, reach: 16000 } },
    { label: 'StoreTraffic_Tbilisi', totals: { spend: 500, orders: 40, revenue: 3000, impressions: 110000, clicks: 3000, reachImpressions: 110000, reach: 45000 } },
  ],
  creative: [
    { label: 'iPhone 16 launch film', totals: { spend: 2100, orders: 205, revenue: 18450, impressions: 240000, clicks: 5600, reachImpressions: 240000, reach: 82000, videoViews: 48000 }, format: 'video' },
    { label: 'Galaxy trade-in', totals: { spend: 1900, orders: 170, revenue: 15300, impressions: 95000, clicks: 3300, reachImpressions: 95000, reach: 24000 }, format: 'image' },
    { label: 'iPhone 16 colours', totals: { spend: 1500, orders: 130, revenue: 11700, impressions: 150000, clicks: 3700, reachImpressions: 150000, reach: 58000 }, format: 'carousel' },
    { label: 'Brand story', totals: { spend: 1400, orders: 70, revenue: 4800, impressions: 230000, clicks: 4100, reachImpressions: 230000, reach: 88000, videoViews: 46000 }, format: 'video' },
    { label: 'Galaxy AI features', totals: { spend: 1300, orders: 115, revenue: 10300, impressions: 70000, clicks: 2300, reachImpressions: 70000, reach: 19000, videoViews: 14000 }, format: 'video' },
    { label: 'Accessories bundle', totals: { spend: 900, orders: 90, revenue: 7000, impressions: 60000, clicks: 2200, reachImpressions: 60000, reach: 16000 }, format: 'carousel' },
  ],
  creative_placement: [
    { label: 'iPhone 16 launch film · Instagram Reels', totals: { spend: 1200, orders: 125, revenue: 11250, impressions: 130000, clicks: 3300 } },
    { label: 'iPhone 16 launch film · YouTube', totals: { spend: 900, orders: 80, revenue: 7200, impressions: 110000, clicks: 2300 } },
    { label: 'Galaxy trade-in · Facebook Feed', totals: { spend: 1100, orders: 105, revenue: 9450, impressions: 55000, clicks: 2000 } },
    { label: 'Galaxy trade-in · Instagram Feed', totals: { spend: 800, orders: 65, revenue: 5850, impressions: 40000, clicks: 1300 } },
    { label: 'iPhone 16 colours · Instagram Stories', totals: { spend: 900, orders: 75, revenue: 6750, impressions: 95000, clicks: 2200 } },
    { label: 'iPhone 16 colours · Facebook Feed', totals: { spend: 600, orders: 55, revenue: 4950, impressions: 55000, clicks: 1500 } },
  ],
  placement: [
    { label: 'Facebook Feed', totals: { spend: 3100, orders: 250, revenue: 21200, impressions: 290000, clicks: 6900 }, platform: 'facebook' },
    { label: 'Facebook Reels', totals: { spend: 1200, orders: 80, revenue: 6800, impressions: 150000, clicks: 2400 }, platform: 'facebook' },
    { label: 'Instagram Reels', totals: { spend: 1500, orders: 125, revenue: 10700, impressions: 150000, clicks: 3200 }, platform: 'instagram' },
    { label: 'Instagram Feed', totals: { spend: 1000, orders: 85, revenue: 7300, impressions: 110000, clicks: 2300 }, platform: 'instagram' },
    { label: 'Instagram Stories', totals: { spend: 900, orders: 70, revenue: 5900, impressions: 125000, clicks: 2100 }, platform: 'instagram' },
    { label: 'Google Search', totals: { spend: 2700, orders: 270, revenue: 23300, impressions: 60000, clicks: 8900 }, platform: 'google_ads' },
    { label: 'YouTube', totals: { spend: 1000, orders: 60, revenue: 4900, impressions: 140000, clicks: 1900 }, platform: 'google_ads' },
    { label: 'Google Display', totals: { spend: 800, orders: 50, revenue: 4100, impressions: 180000, clicks: 2400 }, platform: 'google_ads' },
    { label: 'Audience Network', totals: { spend: 200, orders: 10, revenue: 800, impressions: 35000, clicks: 900 }, platform: 'other' },
  ],
  device: [
    { label: 'Android', totals: { spend: 5100, orders: 380, revenue: 28900, impressions: 560000, clicks: 13800 } },
    { label: 'iOS', totals: { spend: 4900, orders: 450, revenue: 41800, impressions: 470000, clicks: 11900 } },
    { label: 'Desktop', totals: { spend: 2100, orders: 150, revenue: 12900, impressions: 180000, clicks: 4500 } },
    { label: 'Tablet', totals: { spend: 300, orders: 20, revenue: 1400, impressions: 30000, clicks: 800 } },
  ],
  category: [
    { label: 'Phones', totals: { orders: 410, revenue: 52000 } },
    { label: 'Audio', totals: { orders: 240, revenue: 11200 } },
    { label: 'Wearables', totals: { orders: 130, revenue: 9800 } },
    { label: 'Accessories', totals: { orders: 190, revenue: 6500 } },
    { label: 'Tablets', totals: { orders: 30, revenue: 5500 } },
  ],
  search_term: [
    { label: 'iphone 16', totals: { spend: 620, orders: 58, revenue: 5200, impressions: 9800, clicks: 2050, impressionShare: 54 }, platform: 'google_ads' },
    { label: 'iphone 16 price', totals: { spend: 410, orders: 39, revenue: 3500, impressions: 6900, clicks: 1380, impressionShare: 49 }, platform: 'google_ads' },
    { label: 'samsung galaxy s26', totals: { spend: 360, orders: 33, revenue: 2900, impressions: 6200, clicks: 1150, impressionShare: 46 }, platform: 'google_ads' },
    { label: 'ee tbilisi', totals: { spend: 190, orders: 41, revenue: 3400, impressions: 3600, clicks: 1240, impressionShare: 91 }, platform: 'google_ads' },
    { label: 'wireless headphones', totals: { spend: 240, orders: 19, revenue: 1100, impressions: 5400, clicks: 760, impressionShare: 32 }, platform: 'google_ads' },
    { label: 'phone trade in', totals: { spend: 170, orders: 16, revenue: 1300, impressions: 2900, clicks: 520, impressionShare: 58 }, platform: 'google_ads' },
  ],
  keyword: [
    { label: '[iphone 16]', totals: { spend: 890, orders: 84, revenue: 7500, impressions: 14200, clicks: 2920, impressionShare: 55 }, platform: 'google_ads' },
    { label: '"buy iphone"', totals: { spend: 430, orders: 38, revenue: 3300, impressions: 8100, clicks: 1390, impressionShare: 41 }, platform: 'google_ads' },
    { label: '[galaxy s26]', totals: { spend: 470, orders: 45, revenue: 3900, impressions: 8800, clicks: 1530, impressionShare: 47 }, platform: 'google_ads' },
    { label: '[ee]', totals: { spend: 230, orders: 52, revenue: 4300, impressions: 4500, clicks: 1560, impressionShare: 93 }, platform: 'google_ads' },
    { label: '"headphones"', totals: { spend: 330, orders: 24, revenue: 1400, impressions: 8200, clicks: 980, impressionShare: 29 }, platform: 'google_ads' },
    { label: '"trade in phone"', totals: { spend: 210, orders: 19, revenue: 1500, impressions: 3700, clicks: 640, impressionShare: 57 }, platform: 'google_ads' },
  ],
  post: [
    { label: 'iPhone 16 unboxing', totals: { organicReach: 42000, engagements: 3150 }, platform: 'instagram', format: 'video' },
    { label: 'Store opening in Batumi', totals: { organicReach: 31000, engagements: 2480 }, platform: 'facebook', format: 'image' },
    { label: 'Five camera tips', totals: { organicReach: 27500, engagements: 2310 }, platform: 'instagram', format: 'carousel' },
    { label: 'Win a Galaxy Watch', totals: { organicReach: 24800, engagements: 2960 }, platform: 'facebook', format: 'image' },
    { label: 'Meet our repair team', totals: { organicReach: 16400, engagements: 980 }, platform: 'facebook', format: 'video' },
    { label: 'Autumn wallpaper pack', totals: { organicReach: 14900, engagements: 1190 }, platform: 'instagram', format: 'carousel' },
  ],
}

/** The stages of each funnel, first to last. */
export const STAGES: Record<StageGroup, StageSample[]> = {
  stage: [
    { label: 'View item', volume: 48200, change: 2, field: 'volume' },
    { label: 'Add to cart', volume: 18300, change: 1.4, field: 'volume' },
    { label: 'Checkout', volume: 5800, change: -0.8, field: 'volume' },
    { label: 'Purchase', volume: 2050, change: 3.1, field: 'volume' },
  ],
  ad_stage: [
    { label: 'Impressions', volume: 1240000, change: 4.2, field: 'spend' },
    { label: 'Clicks', volume: 31000, change: 2.7, field: 'spend' },
    { label: 'Landing views', volume: 22400, change: 1.9, field: 'spend' },
    { label: 'Results', volume: 1000, change: 6.4, field: 'orders' },
  ],
  app_stage: [
    { label: 'Install', volume: 8100, change: 12, field: 'installs' },
    { label: 'Registration', volume: 4900, change: 9.3, field: 'registrations' },
    { label: 'First order', volume: 1650, change: 7.1, field: 'payingUsers' },
    { label: 'Repeat order', volume: 620, change: 5.5, field: 'payingUsers' },
  ],
  lead_stage: [
    { label: 'New', volume: 240, change: 5.3, field: 'leads' },
    { label: 'Qualified', volume: 110, change: 7.8, field: 'qualifiedLeads' },
    { label: 'Visit', volume: 62, change: 5.1, field: 'visits' },
    { label: 'Reservation', volume: 38, change: 2.7, field: 'visits' },
    { label: 'Deal', volume: 28, change: 3.7, field: 'deals' },
  ],
}
