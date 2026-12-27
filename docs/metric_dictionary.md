# Metric dictionary

What a metric is, where it is saved, how a report uses it, and how it becomes a number.

The whole report builder is described in [architecture.md](architecture.md), and full JSON examples are in [report-json.md](report-json.md). **Later** marks what is planned but not built.

## 1. The idea

The dictionary holds the **definition** of every metric, once. A report only points to it. The numbers come from a third place, the data.

```
Detail (in the report)          "show spend here, call it Ad budget"
  │  metricKey + metricVersion
  ├──► Metric dictionary        what spend means: formula, format, attribution
  │       └──► Metric sources   where it is read from: Meta, Google Ads
  └──► Data                     the number: 12,400
```

| Question | Answer is in | Example |
|---|---|---|
| Which metric, and under what name? | Detail | `spend`, "Ad budget" |
| What does it mean? | Metric dictionary | sum(spend), currency |
| How much is it? | Data | 12400 |

**Why they are separate:** "Cost per order" means the same in every report, and a report never holds an old number by mistake.

## 2. Where everything is

| What | Now | Later |
|---|---|---|
| Metric definitions | `METRIC_ROWS` in `metricDictionary/const.ts` | `metrics` table |
| Sources | `METRIC_SOURCE_ROWS` in `metricDictionary/const.ts` | `metric_sources` table |
| Allowed keys | `MetricKey` in `types.ts` | Rows of `metrics` |
| Details | Store (`ReportElement.details`) | `report_element_metrics` table |
| Numbers | `sampleData/const.ts` | Synced platform data |
| Calculation | `sampleData/utils.ts` | Query builder |

All paths are inside `src/pages/Builder/`. `METRICS`, in the same file as the rows, is not a third list: it is `METRIC_ROWS` with only the current version of each metric.

## 3. The `metrics` table

One row is **one version of one metric**. `key` + `version` is unique.

| Column | Example | What it is for |
|---|---|---|
| `key` | `cost_per_order` | The metric's permanent id. Details point to it. |
| `version` | `4` | Goes up when the definition changes. |
| `isCurrent` | `true` | The version drafts and live reports use. Exactly one per key. |
| `nameEn`, `nameKa` | Cost per order | The default name, copied into a new detail. |
| `description` | How much ad spend it took to get one order. | The meaning in plain words. |
| `formula` | `spend ÷ orders` | How it is calculated. **Only text now** (see section 7). |
| `attribution` | 7-day click, 1-day view | Which results are credited to the ads. `null` when it doesn't apply. |
| `type` | `verified` | `verified`, or `directional` for a platform's estimate, like reach. |
| `summable` | `false` | Can days, campaigns or accounts be added together? |
| `format` | `currency` | `number`, `currency` or `percent`. |
| `goodDirection` | `lower` | `higher`, `lower` or `neither` is better. |
| `family` | `ecommerce` | The group it belongs to: delivery, traffic, app and so on. |
| `changedBy`, `changedAt` | Data owner, 2026-06-03 | Who made this version, and when. |

**What the app uses now:** `key`, `version`, `isCurrent`, the names, `format` and `summable`. The other columns are only shown to the team, under **About this metric** in the edit popover.

## 4. The `metric_sources` table

One row is one platform or file that a metric version reads. One metric can have many sources, so they have their own table.

```jsonc
{ "metricKey": "cost_per_order", "metricVersion": 2, "source": "meta" }        // version 2: only Meta

{ "metricKey": "cost_per_order", "metricVersion": 4, "source": "meta" }        // version 4: Meta
{ "metricKey": "cost_per_order", "metricVersion": 4, "source": "google_ads" }  //            and Google Ads
```

Sources belong to a version because they can change too. They are only shown now; **later** the query builder reads them.

A source is not the same as an element's platform. Sources say where a metric **can** be read from. `platforms` on an element says which of the ad platforms the user **wants** to see.

## 5. How a metric gets into a report

A detail is one card, column or line. `createDetail` (`store/utils.ts`) makes it from a metric key:

```
Template     metrics: ["spend", "orders"]
                 │  the user picks the module
                 ▼
createDetail("spend")  ◄── names from METRICS.spend
                 │
                 ▼
Element      details: [ { spend }, { orders } ]
```

```jsonc
{
  "id": "3dea",            // new, made for this detail
  "metricKey": "spend",    // the link to the dictionary
  "metricVersion": null,   // null: the current version
  "labelEn": "Spend",      // copied from nameEn, the user can rename it
  "labelKa": "ხარჯი"       // copied from nameKa
}
```

| Copied into the detail | Only linked |
|---|---|
| The key and the two names | Formula, format, attribution, sources and all the rest |

Names are copied so that the user can rename a metric in one report without changing it for everyone. The rest must be the same in every report, so it is never copied.

A detail is also created when the user adds a card, column or chart metric. Choosing another metric for an existing one changes its key and resets its names.

**Relations:**

```
metrics (key, version)  1 ──── many  metric_sources (metricKey, metricVersion)
metrics (key)           1 ──── many  details        (metricKey, metricVersion or null)
element                 1 ──── many  details
```

## 6. Versions

A row is never edited. A new definition is a new row, and `isCurrent` moves to it.

| `cost_per_order` | Attribution | Sources | `isCurrent` |
|---|---|---|---|
| Version 3 | 7-day click | Meta, Google Ads | `false` |
| Version 4 | 7-day click, 1-day view | Meta, Google Ads | `true` |

| Where | `metricVersion` | After version 5 is added |
|---|---|---|
| Draft and live report | `null` | Uses version 5 right away |
| Snapshot | `4`, filled in when it is created | Stays on version 4 |

`getMetric(key, version)` finds the row. With `null` it returns the current one.

## 7. How the value is calculated

There are two kinds of metrics:

| Kind | Examples | How |
|---|---|---|
| Base | `spend`, `orders`, `revenue` | Read from the data |
| Calculated | `cost_per_order`, `roas`, `aov` | From base metrics |

`getElementData` returns the numbers for one element. It takes the element's `groupBy`, `splitBy`, `platforms` and `filters`, and the report's filters, and works in this order:

1. Take the base numbers that pass the platforms and all filters.
2. Add them together.
3. Calculate the ratios from the result (`toValues`).

**Ratios come from totals, never from an average.** The sample campaigns show why:

| Campaign | Spend | Orders | Cost per order |
|---|---|---|---|
| iPhone16 Prospecting | 4,300 | 380 | 11.32 |
| Galaxy Retargeting | 3,900 | 340 | 11.47 |
| Awareness Brand | 2,800 | 150 | 18.67 |
| Accessories Sale | 900 | 90 | 10.00 |
| Store Traffic | 500 | 40 | 12.50 |
| **Total** | **12,400** | **1,000** | **12.40** |

12,400 ÷ 1,000 = **12.40** is right. The average of the five costs is 12.79, which is wrong, because a small campaign counts as much as a big one. This is what `summable: false` means.

Reach is `summable: false` for another reason: one person can use both Facebook and Instagram. 140,000 + 118,000 is 258,000, but together they reached 222,000 people.

**The formula in the dictionary is only text.** Changing it changes what the team reads, not the number. The real calculation is written by hand in `sampleData/utils.ts`.

## 8. From detail to screen

A KPI card with the detail `{ metricKey: "cost_per_order", metricVersion: null, labelEn: "Cost per order" }`:

| Step | Result |
|---|---|
| 1. Get the element's data | `totals: { spend: 12400, orders: 1000, cost_per_order: 12.4 }` |
| 2. Find the value: `totals[metricKey]` | `12.4` |
| 3. Format it, with `format` from the dictionary | `12.40 GEL` |
| 4. Draw it under the detail's name | **Cost per order: 12.40 GEL** |

The same card with `platforms: ["facebook"]` gets 4,300 ÷ 330 = **13.03 GEL**. The detail and the metric don't change, only the data.

**With a split**, the data has one set of values per group, and each detail finds its value by its key:

```jsonc
// table: groupBy "campaign", details: spend, orders
"groups": [
  { "label": "iPhone16 Prospecting", "values": { "spend": 4300, "orders": 380 } },
  { "label": "Galaxy Retargeting",   "values": { "spend": 3900, "orders": 340 } }
]
```

| | `spend` (detail 1) | `orders` (detail 2) |
|---|---|---|
| iPhone16 Prospecting | 4,300 GEL | 380 |
| Galaxy Retargeting | 3,900 GEL | 340 |

**With a second split** (`splitBy`), every group also has `parts`, and the ratios are calculated for each part:

```jsonc
// column chart: groupBy "month", splitBy "platform", detail: revenue
{ "label": "Oct", "values": { "revenue": 82000 }, "parts": [{ "label": "Facebook", "values": { "revenue": … } }, …] }
```

The sample data only knows age with gender and weekday with hour. For any other pair, and for filters on campaign, region or device, it divides the numbers by the share in the period total. The backend will return the real ones.

**When there is no number:** not every metric exists for every split (there is no reach per month). The metric list disables such metrics, and a table cell or card without a value shows "—".

**Numbers are saved only in a snapshot**, in its `data`. Everywhere else they are calculated when the element is drawn.

## 9. All metrics

| Key | Formula | Format | Summable | Current version |
|---|---|---|---|---|
| `orders` | sum(purchase) | number | yes | 2 |
| `revenue` | sum(purchase_value) | currency | yes | 1 |
| `spend` | sum(spend) | currency | yes | 2 |
| `cost_per_order` | spend ÷ orders | currency | no | 4 |
| `roas` | revenue ÷ spend | number | no | 1 |
| `aov` | revenue ÷ orders | currency | no | 1 |
| `reach` | reach, from the platform | number | no | 1 |
| `installs` | sum(install) | number | yes | 1 |
| `cost_per_install` | spend ÷ installs | currency | no | 1 |
| `registrations` | sum(sign_up) | number | yes | 1 |
| `paying_users` | sum(first_order) | number | yes | 1 |
| `volume` | sum of the stage event | number | yes | 1 |
| `step_rate` | stage ÷ previous stage | percent | no | 1 |
| `drop_off` | 100% − step rate | percent | no | 1 |
| `result` | the result metric of the module | number | no | 1 |
| `cost_per_result` | spend ÷ result | currency | no | 1 |
| `change` | (period − compared) ÷ compared | percent | no | 1 |
| `impressions` | sum(impressions) | number | yes | 1 |
| `clicks` | sum(clicks) | number | yes | 1 |
| `ctr` | clicks ÷ impressions | percent | no | 1 |
| `cpc` | spend ÷ clicks | currency | no | 1 |
| `cpm` | spend ÷ impressions × 1,000 | currency | no | 1 |
| `frequency` | impressions ÷ reach, from platforms that report reach | number | no | 1 |
| `video_views` | sum(video_views) | number | yes | 1 |
| `leads` | sum(lead) | number | yes | 1 |
| `qualified_leads` | sum(qualified_lead) | number | yes | 1 |
| `qualification_rate` | qualified leads ÷ leads | percent | no | 1 |
| `cost_per_lead` | spend ÷ leads | currency | no | 1 |
| `cost_per_qualified_lead` | spend ÷ qualified leads | currency | no | 1 |
| `deals` | sum(deal) | number | yes | 1 |
| `deal_value` | sum(deal_value) | currency | yes | 1 |
| `cost_per_deal` | spend ÷ deals | currency | no | 1 |
| `planned_spend` | sum(planned_spend) | currency | yes | 1 |
| `spend_variance` | (spend − planned spend) ÷ planned spend | percent | no | 1 |
| `target` | from the media plan | number | no | 1 |
| `actual` | the metric of the row | number | no | 1 |
| `against_target` | (actual − target) ÷ target | percent | no | 1 |
| `attributed_result` | the ad result of the row | number | no | 1 |
| `business_total` | the business result of the row | number | no | 1 |
| `share_of_total` | from our ads ÷ business total | percent | no | 1 |
| `blended_cost` | spend ÷ business total | currency | no | 1 |
| `impression_share` | impression share, from the platform | percent | no | 1 |
| `organic_reach` | organic reach, from the platform | number | no | 1 |
| `engagements` | sum(engagements) | number | yes | 1 |
| `engagement_rate` | engagements ÷ organic reach | percent | no | 1 |

**To add a metric now:** add its key to `MetricKey`, its row to `METRIC_ROWS`, its sources to `METRIC_SOURCE_ROWS`, and its numbers or calculation to `sampleData/`.

## 10. Later: the backend

1. `METRIC_ROWS` and `METRIC_SOURCE_ROWS` become the first rows of the two tables.
2. Details are saved in `report_element_metrics`, with a `position` column, because a table has no order of its own.
3. The query builder replaces `getElementData` and returns the same shape, so the elements stay almost the same.

```
Asks      metrics: spend, cost_per_order · split: campaign · platforms: facebook · October 2026
Builder   finds the versions → reads the sources → adds the base numbers → calculates the ratios
Returns   { totals, groups }
```

## Known gaps

- **Formatting ignores the version.** `formatMetricValue` always uses the current version's `format` and `summable`, so a change there would also change how old snapshots look.
- **Renaming a metric doesn't reach existing reports**, because names are copied. A fix is to leave the name empty until the user types one.
- **`cost_per_install` says `spend ÷ installs`**, but it uses only the spend of app campaigns.

## Open questions

**1. How is a formula saved so that the query builder can run it?** Text is not safe to run. One option is a structured formula, `{ "divide": ["spend", "orders"] }`. To decide with the backend developer.

**2. Are `change`, `result`, `step_rate` and `drop_off` normal metrics?** `change` can apply to any metric, `result` means something else in each module, and the other two exist only between funnel stages. They may need their own place.
