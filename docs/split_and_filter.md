# Split and filter

Two ways to change what an element shows. The metric stays the same; only the data behind it changes. The rest of the builder is in [architecture.md](architecture.md).

All numbers here are the sample data for October 2026.

## 1. The difference

| | What it does | Example |
|---|---|---|
| **Split** | Divides the number into parts | Spend **per** device: 4 numbers |
| **Filter** | Leaves some data out | Spend **without** Android: 1 smaller number |

They work together: a table split by campaign and filtered to Android has one row per campaign, and every row counts only Android.

| | Report | Element | Detail |
|---|---|---|---|
| Split | No | Yes, up to two | No |
| Filter | Yes | Yes | No |

- **No split on the report:** its elements need different splits.
- **No split on a detail:** all columns of a table share the same rows.

## 2. Filter

A filter has three parts:

| Part | Options |
|---|---|
| Only or without | **Only** keeps the chosen values, **Without** removes them |
| Field | Platform, campaign, region, device |
| Values | One or more |

### Only and Without

Spend by device:

| Device | Spend | Orders |
|---|---|---|
| Android | 5,100 | 380 |
| iOS | 4,900 | 450 |
| Desktop | 2,100 | 150 |
| Tablet | 300 | 20 |
| **Total** | **12,400** | **1,000** |

The same KPI cards with a filter on Android:

| Filter | Counts | Spend | Orders | Cost per order |
|---|---|---|---|---|
| None | Everything | 12,400 | 1,000 | 12.40 |
| **Only** Android | Android | 5,100 | 380 | 13.42 |
| **Without** Android | iOS, Desktop, Tablet | 7,300 | 620 | 11.77 |

Cost per order is calculated again from the filtered spend and orders: 7,300 ÷ 620 = 11.77.

**Why both:** to leave out one campaign of five, choose Without and click one. With Only you would click the other four, and a campaign added later would be missing.

### Where to set it

Both are in the **Edit** step.

| | Whole report | One element |
|---|---|---|
| Where | **Filters** button above the preview | **Add filter** on the element |
| Changes | Every element | Only this element |
| Fields | Platform, campaign, region, device | Campaign, region, device |
| The client sees | Text under the report name | A tag on the element, e.g. "Without Android" |
| Can be hidden from the client | No | Yes, with the eye button |
| Undo | No | Yes |

An element has no platform field because its platform tags (Facebook, Instagram, Google Ads) already do that.

### Several filters

- **Several values in one filter:** any of them. Only Android, iOS → 10,000 GEL.
- **Several filters:** data must pass all of them. Report *Without Store Traffic* and element *Without Android* → 7,006 GEL.
- **No values chosen:** the filter does nothing.
- **Nothing passes:** the element shows "—" or "No data."

### How it is saved

The same shape on the report (`report.filters`) and on an element (`element.filters`):

```jsonc
"filters": [
  {
    "id": "c07b",
    "field": "device",        // platform, campaign, region or device
    "operator": "is_not",     // is: Only, is_not: Without
    "values": ["Android"]
  }
]
```

An empty list means everything is counted. The element's platforms are saved separately, in `platforms`.

## 3. Split

### One split: `groupBy`

**Split by** in the ⋮ menu. It makes the rows of a table, the bars of a chart or the points of a line. Rows and bars are never saved; they come from the data.

### Second split: `splitBy`

Divides every group again. Optional, and only in three elements:

| Element | `groupBy` | `splitBy` | Name in the ⋮ menu |
|---|---|---|---|
| Column chart | The columns | The colors inside a column | Color by |
| Line chart | The points in time | One line per part | Color by |
| Heat map | The rows | The columns (always set) | Rows, Columns |

Revenue by month and platform. The October column:

| Part | Revenue |
|---|---|
| Facebook | 28,000 |
| Instagram | 23,900 |
| Google Ads | 32,300 |
| Other | 800 |
| **October** | **85,000** |

- **"Other"** is the part the split has no name for, so the parts always add up to the whole.
- **One metric:** with Color by, the chart keeps only its first metric. More would be unreadable.
- **Stacked or side by side:** columns are stacked when the metric can be added up (revenue), and side by side when it can't (cost per order).
- Stages, modules, outcomes and targets can't have a second split.

```jsonc
{
  "type": "column_chart",
  "groupBy": "month",
  "splitBy": "platform",      // null: no second split
  "details": [{ "metricKey": "revenue", … }],
  …
}
```

## 4. How the numbers are made

`getElementData(element, report.filters)` in this order:

1. Join the report's filters with the element's filters and platforms.
2. Keep only the data that passes all of them.
3. Divide it by `groupBy`, then by `splitBy`.
4. Calculate the ratios from the result, never from an average.

**Later**, in the backend, it is one query:

```sql
SELECT month, platform, sum(revenue)
FROM …
WHERE device NOT IN ('Android')     -- filters
GROUP BY month, platform            -- groupBy, splitBy
```

A snapshot saves the numbers after the filters, so it never changes.

## 5. Limits of the prototype

- **Estimated numbers:** the sample has real pairs only for age with gender and weekday with hour. Other pairs, and filters on campaign, region or device, use shares of the total. For example, *Without Android* lowers every campaign by the same percent.
- **Missing numbers:** the sample has no installs per campaign, so app elements are empty with a campaign filter. Targets are empty with any filter.
- **The change** ("up 6.4% vs Sep") is fixed text and doesn't follow filters.

## 6. Code

| What | Where (`src/pages/Builder/`) |
|---|---|
| Types: `DataFilter`, `GroupBy`, `ReportElement` | `types.ts` |
| Numbers | `sampleData/utils.ts` |
| Filter fields and their editor | `components/FilterEditor/` |
| Filters button of the report | `components/ReportFilters/` |
| Split fields and their options | `components/elements/GroupBySelect/` |
| Parts as colors and lines | `components/elements/hooks/splitSeries.ts` |

**To add a filter field:** add it to `FilterField`, to `FILTER_FIELD_LABELS` and to the two field lists in `FilterEditor/const.ts`. It must also be a split in `GROUP_TOTALS`, because its values come from there.
