# CompareKit – Product Comparison Widget

A product comparison widget built with React + TypeScript as part of a Junior+ Frontend test assignment.

## Features

- Browse 8 smartphones in a card grid
- Select up to 3 products for comparison
- Side-by-side comparison table (features as rows, products as columns)
- Rows with differing values are visually highlighted in yellow
- Remove any product from comparison with a single click
- Selected products and active view **persist across page reloads** via localStorage

## Tech Stack

- **React 18** — functional components and hooks
- **TypeScript** — full type safety across components and data
- **Vite** — fast dev server and bundler
- **Tailwind CSS v4** — utility-first styling, no UI framework

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── types/         # Product interface
├── data/          # Hardcoded product list and field labels
├── hooks/         # useComparison — selection logic + localStorage
├── components/    # ProductCard, ComparisonTable
└── App.tsx        # Layout, routing between catalog and compare views
```

## Architecture Decisions

### Custom hook for state — `useComparison`

All comparison logic lives in one hook: selecting, removing, checking limits, and persisting to localStorage. Components stay dumb — they only receive data and call handlers.

### localStorage — IDs only, not full objects

Only selected product IDs are saved to localStorage, not the full product objects. On mount, the hook reads the IDs and derives the selected products from the source array. This avoids stale data if product info changes later.

### View persistence

The active view (`catalog` or `compare`) is also saved to localStorage. Refreshing the page keeps the user on the same view instead of resetting to catalog.

### Highlighting differing rows

`isDifferent()` uses a `Set` to check whether all products share the same value for a given field. O(n) per row, works for any number of selected products.

### No router, no global state library

Two views managed by a single `useState` — a full router would be overkill. State is local to this feature, so Redux or Zustand adds unnecessary complexity.

### No UI framework

Plain Tailwind utilities only. Keeps the bundle small and avoids overriding third-party component styles.
