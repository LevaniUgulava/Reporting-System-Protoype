# Report builder architecture

How the report builder works and why we built it this way.

This is a prototype: no backend yet, and the numbers are sample data. **Later** marks what is planned but not built. Code rules are in [CLAUDE.md](../CLAUDE.md).

```
Template (fixed)  ──copy──►  Report (editable)
                             └─ Module
                                └─ Element ──► React component (shadcn/ui)
                                   └─ Detail: name + metric
                                               └─► Metric: calculates the value
```

Full JSON examples of a template, report, module, element, detail and metric: [report-json.md](report-json.md).

## 1. Template

A template is a fixed module: a name, a question and a list of elements. It is only data (JSON), with no logic and no design.

```ts
{
  key: 'campaigns',
  name: 'Campaigns',
  elements: [
    { type: 'kpi_cards', metrics: ['spend', 'orders'] },
    { type: 'table', metrics: ['spend', 'orders'], groupBy: 'campaign' },
  ],
}
```

When the user picks a module, the template is **copied** into the report, and the user edits the copy. The template never changes.

- **Templates stay as JSON in the code.** They are not saved in the database.
- **A custom module is an edited copy** inside one report. It is not reused in other reports.
- All modules: [Module Library in Notion](https://app.notion.com/p/429d937adaa8811398e2df883acb292f). The prototype has modules 01–18; 19 and 20 are later phases.
- Code: `MODULE_TEMPLATES` in `src/pages/Builder/const.ts`

## 2. Elements

An element is one block of a module: KPI cards, a table, a chart or a note. Each type is mapped to one React component:

```ts
ELEMENT_MAPPER = {
  kpi_cards: KpiCardsElement,
  table: TableElement,
  bar_chart: BarChartElement,
}
```

The element says only `type: 'table'`, and the mapper finds the component. The type is copied into the report, so a later template change can't break old reports. A new type needs one component and one line in the mapper.

An element also has:

- **Split by** (`groupBy`): one row or bar per campaign, region, month and so on.
- **Color by** (`splitBy`): an optional second split. Revenue by month and platform is one column per month, with one color per platform.
- **Platforms:** Facebook, Instagram or Google Ads. Empty means all.
- **Filters:** leave data out, e.g. only Batumi, or without one campaign.

**Split and filter are different.** A split divides the number into parts; a filter leaves some data out.

| | Report | Element | Detail |
|---|---|---|---|
| Split | No | Yes, up to two | No |
| Filter | Yes | Yes | No |

- **Why a split is not on the report:** elements of one report need different splits.
- **Why a split is not on a detail:** all columns of a table share the same rows.
- **The second split** works in the column chart, line chart and heat map (rows and columns). The chart then shows one metric, because more would be unreadable.
- **"Other"** is the part the second split has no name for, so the parts always add up to the whole.
- **Filters of the report and the element apply together.** The report's are under **Filters** above the preview in the Edit step, an element's are on the element.

Examples and the details of both: [split_and_filter.md](split_and_filter.md).

**Why platforms are per element:** a report combines data from all platforms in one place. One element can show only Facebook while the rest of the report shows everything.

Code: `src/pages/Builder/components/elements/const.ts`

## 3. Details

A detail is one card, column or line inside an element. It has its own name and its own metric:

```ts
{ labelEn: 'Ad budget', metricKey: 'spend' }
```

**Why:** one element often shows different data, so one metric for the whole element is not enough. In a table, one column is spend and the next is orders. With details, each column has its own metric, and the user can add, remove or rename one without touching the others.

| Element | One detail is |
|---|---|
| KPI cards | One card |
| Table | One column |
| Line chart, stacked bar, side-by-side bars | One metric in the chart |
| Bar chart, column chart, funnel, heat map | The chart's only metric |
| Creative gallery | One number under every creative or post |
| Definitions | One metric in the list, without its number |
| Note | No details, only text |

Table rows and bars are not details. They come from the data through **Split by**; the user can hide a table row and add it back.

## 4. Metrics

A metric knows how to calculate a value: its formula, its sources and its version.

| Metric | Formula | Sources |
|---|---|---|
| `spend` | sum(spend) | Meta, Google Ads, … |
| `cost_per_order` | spend ÷ orders | Meta, Google Ads |

**Later:** the backend has a query builder. It takes the metric, builds the query and returns the value.

- **One definition.** "Cost per order" means the same in every report.
- **Versions.** A changed formula is a new version, and old ones stay. A draft and the live report use the current version; a snapshot saves the exact one.
- **Ratios come from totals.** Total spend ÷ total orders, never an average of daily ratios.

Users choose metrics from the dictionary. **Later** they can also create their own; the prototype doesn't include this.

Metrics are constants now, with the same columns as the [Notion tables](https://app.notion.com/p/429d937adaa88183b6e0e2502ac4367e). **Later** they come from the database.

Columns, versions and calculation in detail: [metric_dictionary.md](metric_dictionary.md). Code: `src/pages/Builder/metricDictionary/`

## 5. From metric to value

We add a metric to a detail and get back its value. **The report saves the metric, never the number.** Only a snapshot saves numbers.

```
Detail   { metricKey: 'orders' }
Data     { orders: 1000, spend: 12400 }
Shown    1,000
```

The match is `values[detail.metricKey]`. In a table, details are the columns, and the data returns one set of values per row.

**Comparison:** the report shows the numbers of its period. The compared period is calculated the same way (same metric version, same platforms and filters) and gives only the change:

```
(1000 − 940) ÷ 940 = up 6.4%
```

Every element gets its numbers from one function, `getElementData` in `src/pages/Builder/sampleData/utils.ts`. It stands in for the backend. They don't follow the period yet, and the change is fixed text.

## 6. Editing

The user makes a report in four steps: **Name and period → Choose template → Edit → Preview and share**.

- **Manual editor:** choose modules and elements, and drag to reorder them.
- **⋮ menu on an element:** change its details, metrics and Split by.
- **Chat:** only the design for now. **Later** it makes the same changes as the manual editor.

All edits are in one Zustand store, with undo and redo. Code: `src/pages/Builder/store/`

## 7. Publish and share

The last step shows the last version of the report at full width, as the client sees it. One bar above it has the status and the links.

**Publishing only changes the status.** Nothing is copied, and the user stays on the same page.

| Status | The client |
|---|---|
| Draft | Can't open any link |
| Published | Can open the live link and the snapshots |

The status can go back to Draft at any time. Publishing again brings the same links back.

A published report has two kinds of links:

| | Live link | Snapshot |
|---|---|---|
| Shows | The last version, always | The report at one moment |
| After an edit | Changes right away | Never changes |
| Numbers | The latest ones | Saved with the snapshot |
| Metric version | Current | The exact one, saved |
| How many | One per report | As many as needed |
| Link | `/reports/<name>` | `/reports/<name>/snapshots/<id>` |

**Why two links:** the live link is for following the results. A snapshot is for a report that must stay the same, like a monthly report the client already approved.

**Numbers are saved only in a snapshot.** Everywhere else they are calculated.

The live link stays the same when the report is renamed. The preview, the live report and snapshots use the same components, so the client gets what the team saw.

## 8. Design

Tables, charts, cards and inputs use **shadcn/ui** (charts are Recharts), in Redberry colours. We build our own component only when shadcn has none.

## 9. What is saved in the database

**Later.** Now the draft is lost on refresh, and published reports and snapshots are saved only in the browser, so a link opens only there.

| Data | Now | Table |
|---|---|---|
| Report: name, period, comparison, filters | Store | `reports` |
| Its modules (edited copies) | Store | `report_modules` |
| Their elements | Store | `report_module_elements` |
| Details | Store | `report_element_metrics` |
| Metrics | Constant | `metrics`, `metric_sources` |
| Templates | JSON in the code | None, they stay in the code |
| Snapshots, with their numbers | Browser | Not decided |
| Other numbers | Sample data | None, they are calculated |

## Open questions

**1. How do we save a formula so the query builder can use it?** Now it is only text, like `spend ÷ orders`, which code can't read safely. One option is a structured formula:

```jsonc
{ "divide": ["spend", "orders"] }
```

To decide with the backend developer.
