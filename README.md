# Lumen

A Next.js + TypeScript playground for practising high-performance UI patterns. Each route isolates a single component concept, keeping things easy to read and experiment with.

## Components

| Component | Route | Description |
|---|---|---|
| Search | `/search` | Autocomplete input with API integration |
| Table | `/table` | Sorted and memoized data grid |
| Modal | `/modal` | Accessible portal-based dialogs |
| Infinite Scroll | `/infinite-scroll` | Pagination via Intersection Observer |
| Multi-Step Form | `/multi-step-form` | Sequential state management with progress tracking |


## Shared Utility — `ClientPortal`

`components/client-portal.tsx` is a reusable wrapper around React's `createPortal`. It renders its children into any DOM element by `id`, adds a backdrop overlay, and wires up `Escape`-to-close keyboard handling automatically. The Modal component is the primary consumer.

## Getting Started

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the component index.

## Stack

- [Next.js](https://nextjs.org)
- TypeScript
- Tailwind CSS
- Lucide React (icons)
