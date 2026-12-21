# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

This is a fresh React 19 + TypeScript + Vite 8 scaffold (the stock `create-vite` template). `src/App.tsx` still holds the template's demo page. Nothing specific to reporting has been built yet. There is no router, state library, data layer, or test framework.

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
```

Rules:
- **Keep logic and template apart.** A `.tsx` file only renders. All state, effects, handlers and derived values go in custom hooks, never in the `.tsx`. This applies to components as well as pages. Give a component with real logic its own folder holding `<Name>.tsx`, `use<Name>.ts` and, if needed, `hooks/`.
- **Split logic into small hooks, then combine them.** Each concern (fetching, filters, pagination, form state, …) gets its own hook in the feature's `hooks/` folder. The main hook (`use<Feature>.ts`, e.g. `useHome.ts`) calls those hooks, wires them together and returns one object. The `.tsx` calls only the main hook.
- **Put things locally first.** A type, constant, hook or component used by one page lives in that page's folder. Move it to `src/types`, `src/const`, `src/hooks` or `src/components` only when more than one feature uses it.
- **Keep types and constants out of component files.** They always go in `types.ts` and `const.ts`, local or global.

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
- Entry chain: `index.html` → `src/main.tsx` (StrictMode root) → `src/App.tsx`. Files in `public/` are served from `/`. For example, `public/icons.svg` is an SVG sprite that `<use href="/icons.svg#...">` references.
