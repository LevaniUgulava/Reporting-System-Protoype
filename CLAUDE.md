# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Frontend prototype of the Redberry **Reporting System** (React 19 + TypeScript + Vite 8). There is no backend yet: pages use sample data (the builder's is in `src/pages/Builder/sampleData/const.ts`). There is no state library, data layer or test framework.

References (claude.ai artifacts, owned by the user):
- **Reporting System Dashboard**: the design every screen is built from (screens: Dashboard, Metric dictionary, Platform connections, Report builder, Report details, Hosted report on phone). Match its layout, copy and tokens.
- **Reporting System: data access brief**: the system design (Sync into an analytical DB, metric dictionary, phases).

Built so far: the global sidebar and the Report builder page (`/builder`). The builder's chat is UI only (`components/WorkspaceChat`: sample messages, sending adds a fixed reply, nothing changes in the report).

Architecture decisions and their reasons are in `docs/architecture.md`, JSON examples of the report data are in `docs/report-json.md`, the metric dictionary (columns, versions, calculation) is in `docs/metric_dictionary.md`, and splits and filters are in `docs/split_and_filter.md`. When a decision changes or a new one is made, or the types change, update those files too.

## Report builder: elements → modules → report

Follows the Notion **Module Library** page (Reporting System → Module Library):
- **Element**: a building block (KPI cards, table, bar chart, line chart, stacked bar, side-by-side bars, funnel chart, column chart, creative gallery, heat map, note, definitions). Each element *type* is one React component.
- **Module**: a fixed template (`MODULE_TEMPLATES` in `src/pages/Builder/const.ts`) listing its elements in order. The prototype has library modules 01–18; 19 and 20 are later phases.
- **Report**: the picked modules in order, each a copy of its template (`ReportModule`).

**Where data lives (one rule):**
1. **Template** (`MODULE_TEMPLATES`): the defaults. Never changes.
2. **Store** (`ReportModule.elements`, one `ReportElement` per element): everything the user can edit. `createModuleFromTemplate` copies it from the template when a module is picked. Components never keep report edits in local state.
3. **Sample data** (`sampleData/`): the numbers. `sampleData/utils.ts` stands in for the backend: it returns them for a split and the element's platforms. Saved only in a snapshot; the backend will return them later.

A **detail** (`ElementDetail`) is one card, column or line: a name and one metric, never a number. KPI cards have one detail per card, a table one per column, the bar chart, column chart, funnel and heat map exactly one; the line chart, stacked bar, side-by-side bars and creative gallery have one per metric, and definitions one per listed metric (it shows the dictionary row, no number). The note has no details: its texts are `notes` on the element. `groupBy` on the element ("Split by") says how the numbers are split, and `splitBy` is an optional second split inside every group (`GroupSample.parts`): the colors of a column chart, the lines of a line chart ("Color by"), or the columns of a heat map (always set). With a second split a chart keeps one metric. Both are on the element, never on a detail or the report. A bar chart draws one bar per group and a table one row per group, so bars and rows are never saved. Every table works this way (stages and modules are splits too). A row can be left out (`hiddenRows`, × on the row) and added back with **Add row**, which picks a group from the data; row numbers are never typed.

Builder layout: two columns. **Left, Workspace** (`components/Workspace`, always shown): a **Chat / Manual** switch (`components/WorkspaceModeSwitch`, store: `workspaceMode`, not persisted, so it always opens in Chat) shows `WorkspaceChat` or `ManualEditor`. The conversation (store: chat slice) is shared by the template and edit steps. Manual mode (`components/ManualEditor`, one hook per part in its `hooks/`): pick modules (6 per page; all their elements start selected) → numbered order list (drag to reorder, × to remove, click to select) → element checklist for the selected module → that module's element order (drag to reorder, × to leave out). Both order lists are the reusable `components/SortableList`. The preview draws elements in `visibleElementKeys` order. **Right, Preview** (`components/PreviewPanel`, sticky phone frame): the client's hosted report, styled like the **Hosted report** screen of the Reporting System Dashboard design. Company info is the store's `report`, which starts as `NEW_REPORT` in `src/pages/Builder/const.ts`, and the preview's parts are in `components/preview/`. The preview page comes from nested routes:
- `/builder` → `pages/PreviewLanding`: the **landing page is only the company info header plus the numbered module list** ("In this report", each row links to its module). Do not add overview numbers, charts or notes to it.
- `/builder/modules/:moduleKey` → `pages/PreviewModule`: one module's chosen elements (through `ElementRenderer`), a back link to the landing page, and previous/next module links.

The preview has a **Phone / Desktop** switch (store: `device`, persisted). Desktop gives the preview the wide column and a browser frame. The preview's scroll area is a Tailwind `@container`, so preview content adapts to the *frame* width with container variants (`@2xl:` and so on), not to the screen width (`md:`/`xl:`). Use container variants for anything inside the preview.

**Four-step flow** (store: `step`, moved with `goToStep`): step 1 *Name and period* (`components/ReportSetup`: report name, period, and what it is compared with, as in the brief's report spec), step 2 *Choose template* (workspace), step 3 *Edit*, step 4 *Preview and share*. Steps 1 to 3 have the same layout (same columns and header heights, same device, so nothing jumps). **Next** needs a name in step 1 and at least one module in step 2. Name, period and comparison are `report` in the store (`updateReport`; not part of undo/redo), and so are the filters of the whole report. The name follows the period until the team types its own. Date rules (previous period, last year, labels, link slug) are in `reportPeriod/utils.ts` (date-fns). The sample numbers don't change with the period yet. Step 3 has no switch: the preview always has edit controls, and the chat (`components/ChatPanel`, store: `isChatOpen`, default open) sits on the left. × closes it and the preview takes the full width; **Open chat** in the preview toolbar brings it back. **Back** in the header or the step indicator goes back. Step 4 has its own layout: `components/ShareBar` on top (one slim line: Draft / Published switch, then the live link and the latest snapshot with their addresses visible, older ones in a popover) and `components/FullPreview` below it, the read-only report at full width without a device frame or inner scroll. Changing the status stays on the page.

**Live report** (`/reports/:reportSlug`) and **snapshots** (`/reports/:reportSlug/snapshots/:snapshotId`), module pages at `…/modules/:moduleKey`: what the client opens, full read-only pages outside `AppLayout`. `publish` (store: publish slice) sets `report.status` and, the first time, `report.slug`, and adds the report to `publishedReports[slug]`. `unpublish` sets the status back to draft: the live link and the snapshots stop opening, and publishing again brings them back. From then on `store/syncLiveReport.ts` copies every edit there, so the live link always shows the last version. The slug comes from the name at publish (with a number when it is taken) and then stays. `createSnapshot` adds a static copy: visible elements, every `metricVersion` filled in, and the numbers themselves (`data`, by element key). Snapshots never change. Until there is a backend, all of it lives in this browser's localStorage, so a link opens only there; when the saved shape changes, raise the store's `version` and extend `store/migrate.ts`. The live pages (`pages/LiveReport*`), snapshots and preview pages draw the same `components/preview/ReportLanding` and `ReportModulePage`; change those, never one side only.

**Edit mode (`isEdit`)**: every element component takes `ElementProps` = `{ element, data, comparedWith, isEdit = false, onChange }`: `element` is the report's editable copy and `data` its numbers. Elements read numbers only from `data`: `ElementRenderer` gets it from `getElementData`, or a snapshot passes its saved one. Its `type` is copied from the template, so drawing an element never needs the template. `isEdit` **defaults to false**, and only the builder's edit step sets it (open or closed chat doesn't matter; not while "Preview as client" is on), so the hosted report never shows edit controls. `ElementRenderer` edits the parts every element shares (title, purpose and platforms). Each element edits its own parts through `onChange(element, field)`: ⋮ opens a small box (`EditPopover`; changes save as you type, no large modals). KPI cards and table columns each have ⋮ → `EditDetailPopover` (metric, names, remove) and share their list logic in `components/elements/hooks/` (`useEditableDetails`). All charts share `ChartFrame` (caption and ⋮) and `hooks/useChartSettings`: ⋮ sets the metrics and "Split by" (`metrics`: `fixed` for the funnel, `one`, or `many` with Add metric). The line chart draws one small chart per metric, never two units on one axis; side-by-side bars without a split compare the ads with `BUSINESS_TOTALS`, which has no platform filter, and with a split put money metrics next to each other per group (planned and actual); the heat map takes both sides from `HEAT_MAP_SPLITS`; the table's ⋮ sets "Split by", with **Add column** and **Add row** below it. `MetricSelect` disables metrics that have no data for the split.

**Metric dictionary** (`src/pages/Builder/metricDictionary/`): mirrors the Notion tables. `METRIC_ROWS` has the columns of `metrics`, one row per version (`isCurrent` marks one per key; old rows never change), and `METRIC_SOURCE_ROWS` is `metric_sources` (which platforms a version reads). A detail's `metricVersion` is null (current version) except in a snapshot, which fills it in. `MetricInfo` in the edit popovers shows the definition and older versions, read-only.

**Platform tags** (`components/elements/PlatformTags`, drawn by `ElementRenderer` in every element with metrics): each element has its own `platforms` (Facebook, Instagram, Google Ads; empty = all) and `isPlatformsVisible` (whether the client sees the tags; the numbers are filtered either way). **Filters** (`DataFilter`: field, `is`/`is_not`, values; edited with `components/FilterEditor`) are on the report (`components/ReportFilters`, the **Filters** button in the preview toolbar of the edit step: platform, campaign, region, device) and on each element (campaign, region, device). `getElementData(element, report.filters)` applies all of them together. The client sees the report's under the report name, and an element's next to its platform tags (the same `isPlatformsVisible` switch).

Undo/redo in the header covers all report changes, element edits included.

**State: Zustand** (`src/pages/Builder/store/`). `useReportBuilderStore` holds the report (modules with undo/redo history), the step, client view and the preview device (only the device and the published reports are persisted). It is built from the slices in `store/slices/` (report, step, preview, chat, publish). Rules:
- Read state only through the selectors in `store/selectors.ts`, one value per call (`useReportBuilderStore(selectModules)`). Selectors return stored values or primitives. Never select a freshly built object or array, because it re-renders on every store change.
- Change state only through `actions` (`useReportBuilderStore(selectActions)`). Components never call `setState`.
- History transitions are pure functions in `store/history.ts`. `commit(history, next, mergeKey)` merges consecutive edits with the same key into one undo step.
- No React context for builder state. `Builder.tsx` renders `BuilderLayout`. Route children (`<Outlet />`) read the store directly, and `PreviewModule` gets its module from `useParams()`.

**Element mapper:** `ELEMENT_MAPPER` in `src/pages/Builder/components/elements/const.ts` maps each element type to its component. Modules and the page never import element components directly: `ElementRenderer` looks them up in the mapper. Every element component takes `ElementProps`. To add a type, create `components/elements/<Type>Element/` and add it to `ElementType` and the mapper.

## Routing and layout

`react-router-dom`. `src/main.tsx` wraps the app in `BrowserRouter`. `src/App.tsx` holds the `<Routes>`: team pages inside `components/AppLayout` (the global `Sidebar` plus `<main>`), the live report outside of it. `/` and unknown paths redirect to `/builder`. Route paths live in `src/const/routes.ts`. Sidebar items live in `src/const/navigation.ts`: an item without `to` is shown as disabled ("Coming soon"), so a new page is wired up by adding its route and giving its item a `to`.

## Styling

Tailwind CSS v4 through `@tailwindcss/vite`. There is no `tailwind.config`: the theme is the `@theme` block in `src/index.css`, holding the Redberry design tokens. Tailwind's default palette is removed (`--color-*: initial`), so only brand colors exist: `red`, `red-hover`, `red-dark`, `red-tint`, `red-tint-2`, `black`, `white`, `ink`, `gray-50`…`gray-900` (Redberry grays, including `gray-150`), `green`, `blue`, `yellow`, `border`, `overlay`. Fonts: `font-sans` is Montserrat (self-hosted in `src/assets/fonts`), `font-mono` is Anonymous Pro (Google Fonts). Add new tokens to `@theme`, never hard-coded hex values in components.

**shadcn/ui is the first choice for everything inside the report elements** (`src/components/ui/`, config in `components.json`, icons from `lucide-react`): Card, Table, Chart (Recharts), Popover, NativeSelect, Calendar, Switch, Input, Textarea, ToggleGroup, Badge, Button. Its color tokens (`primary`, `muted`, `chart-1`…`chart-5`, …) are mapped to the brand colors in the `@theme static` block of `src/index.css`; change colors there, not in `components/ui`. Add a component with `npx shadcn@latest add <name>`, then replace its `from "cn"` import with `@/utils/cn` and uninstall the `cn` package. Chart tooltips use `ChartValueTooltip`, so values are formatted like in the rest of the report.

The app around the report still uses our own components, which mirror the Redberry design system: `Button`, `Badge`, `Avatar`, `Eyebrow`, `Icon` (inline SVGs, add new ones to `components/Icon/const.tsx` and `types/icon.ts`) and `IconButton`. Use shadcn or these instead of restyling raw elements. Long class strings and variant maps go in the component's `const.ts`.

## Project structure (required)

Follow this layout for all new code. Keep things organized by feature.

```
src/
  pages/
    Home/                  # one folder per page/feature, PascalCase
      Home.tsx             # template only: JSX that renders what the hook returns
      useHome.ts           # main page hook: combines the hooks below, the only hook Home.tsx calls
      hooks/               # small single-purpose hooks for this page
        useFetch.ts        #   e.g. data loading
        useFilters.ts      #   e.g. filter state
      components/          # components used only by this page
      types.ts             # types used only by this page
      const.ts             # constants used only by this page
  components/              # global components shared across pages
  hooks/                   # global hooks shared across pages
  types/                   # global types, one file per feature/domain
  const/                   # global constants, one file per feature/domain
  utils/                   # global helpers (e.g. cn)
```

Rules:
- **Keep logic and template apart.** A `.tsx` file only renders. All state, effects, handlers and derived values go in custom hooks, never in the `.tsx`. This applies to components as well as pages. Give a component with real logic its own folder holding `<Name>.tsx`, `use<Name>.ts` and, if needed, `hooks/`.
- **Split logic into small hooks, then combine them.** Each concern (fetching, filters, pagination, form state, …) gets its own hook in the feature's `hooks/` folder. The main hook (`use<Feature>.ts`, e.g. `useHome.ts`) calls those hooks, wires them together and returns one object. The `.tsx` calls only the main hook.
- **Put things locally first.** A type, constant, hook or component used by one page lives in that page's folder. Move it to `src/types`, `src/const`, `src/hooks` or `src/components` only when more than one feature uses it.
- **Keep types and constants out of component files.** They always go in `types.ts` and `const.ts`, local or global.
- **Always import with absolute paths** through the `@/` alias (`@/components/Button/Button`, `@/pages/Builder/types`), even for files in the same folder. Never use `./` or `../` imports.
- **Join class names with `cn`** (`@/utils/cn`: `clsx` + `tailwind-merge`), never with template literals or string concatenation. Pass conditional classes as `cn('base', isActive && 'active')`. Later arguments win Tailwind conflicts, so put override classes (e.g. a `className` prop) last.

## Commands

- `npm run dev`: start the Vite dev server with HMR
- `npm run build`: type-check (`tsc -b`, project references) and then build to `dist/`
- `npm run lint`: run ESLint (flat config in `eslint.config.js`)
- `npm run preview`: serve the production build

No test runner is configured. `npm run build` is the type-check gate.

## Toolchain notes

- **React Compiler is enabled.** `vite.config.ts` runs `babel-plugin-react-compiler` through `@rolldown/plugin-babel`, so components are memoized automatically. Don't add manual `useMemo`, `useCallback` or `React.memo` unless there is a measured reason. Write components that follow the Rules of React, because `eslint-plugin-react-hooks` (v7) reports patterns the compiler can't optimize.
- Vite devtools (`@vitejs/devtools`) runs only in dev (`apply: 'serve'`).
- TypeScript is strict about unused code (`noUnusedLocals`, `noUnusedParameters`). It also sets `verbatimModuleSyntax`, so import types with `import type`, and `erasableSyntaxOnly`, so `enum`, `namespace` and constructor parameter properties are not allowed.
- `tsconfig.app.json` covers `src/` (browser code). `tsconfig.node.json` covers `vite.config.ts`.
- `eslint-plugin-react-refresh` warns when a file exports anything besides components. Put shared constants and helpers in separate modules.
- Entry chain: `index.html` → `src/main.tsx` (StrictMode + BrowserRouter) → `src/App.tsx`.
- Import alias `@/` → `src/` (set in both `tsconfig.app.json` and `vite.config.ts`).
