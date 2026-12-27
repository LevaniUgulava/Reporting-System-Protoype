# Report JSON

What a template and a report look like as data. The ideas behind them are in [architecture.md](architecture.md); the types are in `src/pages/Builder/types.ts`.

The structure is exactly what the app makes. Some values are changed to show an edited report, ids are shortened, and `…` marks parts left out.

## 1. Template

One fixed module. It stays in the code and never changes.

```jsonc
{
  "key": "campaigns",
  "name": "Campaigns",
  "question": "Which campaigns moved the numbers?",
  "elements": [
    {
      "key": "campaigns.kpis",
      "type": "kpi_cards",              // which React component draws it
      "title": "Campaign KPIs",
      "purpose": "Totals across all campaigns.",
      "metrics": ["spend", "orders", "cost_per_order", "roas"]
    },
    {
      "key": "campaigns.concentration",
      "type": "bar_chart",
      "title": "Spend concentration",
      "purpose": "Which campaigns took most of the budget.",
      "metrics": ["spend"],
      "groupBy": "campaign"             // one bar per campaign
    },
    {
      "key": "campaigns.table",
      "type": "table",
      "title": "Campaign table",
      "purpose": "Top campaigns, sorted by spend.",
      "metrics": ["spend", "orders", "cost_per_order"],
      "groupBy": "campaign",            // one row per campaign
      "hiddenRows": ["Accessories Sale", "Store Traffic"]
    }
  ]
}
```

When the user picks the module, it is copied into the report. Each metric in `metrics` becomes a **detail**, so it can be renamed, changed or removed.

## 2. Entire report

```jsonc
{
  "report": {
    "clientMark": "EE",
    "title": "EE · October 2026",
    "period": { "from": "2026-10-01", "to": "2026-10-31" },
    "comparison": { "type": "previous" },   // previous, last_year or custom
    "filters": [                            // for every element; empty: everything
      { "id": "9f21", "field": "campaign", "operator": "is_not", "values": ["Store Traffic"] }
    ],
    "language": "English",
    "dataDate": "2026-11-05",
    "dataSource": "Sample data",
    "slug": "ee-october-2026",              // null until the first publish
    "status": "published"                   // draft or published
  },
  "modules": [
    { "key": "campaigns", … },              // in the order of the report
    { "key": "funnel", … }
  ],
  "publishedAt": "2026-11-06T09:00:00.000Z", // after the first publish
  "snapshots": [ { … } ]                     // after the first publish, newest first
}
```

### Snapshot

A static copy of the report. It is the only place where numbers are saved.

```jsonc
{
  "id": "e5cd8082",                          // last part of its link
  "createdAt": "2026-11-06T10:30:00.000Z",
  "report": { … },
  "modules": [ … ],                          // only visible elements, with exact metric versions
  "data": {                                  // the saved numbers, by element
    "campaigns.table": {
      "groups": [
        { "label": "iPhone16 Prospecting", "values": { "spend": 4300, "orders": 380 } }
      ],
      "totals": { "spend": 12400, "orders": 1000, … },
      …
    }
  }
}
```

## 3. Module in a report

```jsonc
{
  "key": "campaigns",
  "visibleElementKeys": ["campaigns.table", "campaigns.kpis"], // what is shown, in order
  "elements": {
    "campaigns.kpis": { … },
    "campaigns.concentration": { … },       // hidden, but its edits are kept
    "campaigns.table": { … }
  }
}
```

A module in a snapshot has only its visible elements.

## 4. Element in a report

```jsonc
{
  "type": "table",                          // which React component draws it
  "title": "Campaign table",
  "purpose": "Top campaigns, sorted by spend.",
  "groupBy": "campaign",                    // null: totals, no split
  "splitBy": null,                          // second split: column chart, line chart and heat map
  "platforms": ["facebook"],                // empty: all platforms
  "filters": [                              // applied together with the report's filters
    { "id": "c07b", "field": "region", "operator": "is", "values": ["Batumi"] }
  ],
  "isPlatformsVisible": true,               // does the client see the platform tags?
  "hiddenRows": ["Store Traffic"],
  "details": [
    { "id": "3dea", "metricKey": "spend", "metricVersion": null, "labelEn": "Ad budget", "labelKa": "ხარჯი" },
    { "id": "ba8d", "metricKey": "orders", "metricVersion": null, "labelEn": "Orders", "labelKa": "შეკვეთები" }
  ],
  "notes": []                               // only the note element uses it
}
```

A chart with two splits, e.g. revenue by month, with one color per platform:

```jsonc
{ "type": "column_chart", "groupBy": "month", "splitBy": "platform", "details": [{ "metricKey": "revenue", … }], … }
```

`type` is copied from the template, so a later change in the template doesn't break old reports.

## 5. Detail

One card, column or line.

```jsonc
{
  "id": "3dea",
  "metricKey": "spend",      // the link to the metric and its value
  "metricVersion": null,     // null: the current version; a snapshot saves the exact one, e.g. 2
  "labelEn": "Ad budget",    // the user can rename it
  "labelKa": "ხარჯი"
}
```

There are no numbers in the report itself, only in a snapshot. The value comes from the metric when the element is drawn:

```jsonc
// example data for a table, one entry per row
[
  { "label": "iPhone16 Prospecting", "values": { "spend": 4300, "orders": 380 } }
]
```

## 6. Metric

The formula is here, not in the detail. The detail saves only `metricKey` and `metricVersion`, and they point to one metric version:

```jsonc
{
  "key": "cost_per_order",                  // detail.metricKey
  "version": 4,                             // detail.metricVersion
  "isCurrent": true,                        // drafts and live reports use this version
  "nameEn": "Cost per order",
  "nameKa": "შეკვეთის ღირებულება",
  "description": "How much ad spend it took to get one order.",
  "formula": "spend ÷ orders",              // how the value is calculated
  "attribution": "7-day click, 1-day view", // which orders are credited to the ads
  "type": "verified",
  "summable": false,                        // can't be added up: calculate it from totals
  "format": "currency",
  "goodDirection": "lower",                 // a lower cost is better
  …
}
```

Its sources are separate rows, one per platform:

```jsonc
[
  { "metricKey": "cost_per_order", "metricVersion": 4, "source": "meta" },
  { "metricKey": "cost_per_order", "metricVersion": 4, "source": "google_ads" }
]
```

**Why the formula is not in the detail:** it is written once, so every report calculates the metric the same way. A changed formula is a new version, and snapshots keep theirs.

From detail to value:

```
detail   { metricKey: "cost_per_order", metricVersion: 4 }
metric   formula: spend ÷ orders
data     12,400 ÷ 1,000
shown    12.40 GEL
```

In the prototype, `formula` is only text that explains the metric. The calculation is written by hand in `sampleData/utils.ts`. **Later** the backend's query builder does it.
