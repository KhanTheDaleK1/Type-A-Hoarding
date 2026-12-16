# Type-A Hoarding

**Type-A Hoarding** is an elite, private, offline-first personal collection management archive designed for hardcore collectors, media hoarders, and organizers. Built with React, TypeScript, Vite, Tailwind CSS, and Dexie (IndexedDB), it provides lightning-fast local storage with private GitHub backup and sync capabilities.

## Key Features

- **Multi-Category Collections**: Organize Books, Movies, Music, Video Games, Board Games, and custom collector categories with user-defined custom fields.
- **AI-Powered Visual Recognition**: Snap or upload a photo of any item to automatically identify it and extract rich metadata using Google Gemini AI.
- **Barcode & QR Scanning**: Instantly lookup books via ISBN barcodes or scan quick response codes for rapid inventory intake.
- **The Spinning Wheel**: Can't decide what to read, watch, or play next? Spin the custom animated wheel to randomly select your next uncompleted item.
- **Series Detection & Goodreads Import**: Automatically group book series and seamlessly import Goodreads library CSVs.
- **Private Cloud Storage**: Securely push and pull encrypted backups to your private GitHub repository.
- **Offline-First & PWA**: Fully functional offline with IndexedDB persistence and Progressive Web App support.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide React, React Router
- **Database**: Dexie.js (IndexedDB wrapper)
- **Scanning**: html5-qrcode, qrcode.react
- **Build Tool**: Vite & TypeScript compiler

## Loading States

Views render accessible skeleton placeholders while Dexie `useLiveQuery` is
in its initial (undefined) state, then swap to content — no more blank
flashes or bare "Loading..." text:

- `DashboardSkeleton`, `CollectionSkeleton`, `ItemDetailSkeleton`,
  `LocationsSkeleton` (in `src/components/Skeleton.tsx`), built on a
  reusable `Skeleton` / `SkeletonText` / `SkeletonCard` / `SkeletonItemRow`
  primitive set with a CSS shimmer (`prefers-reduced-motion` respected) and
  `role="status"` / `aria-busy` semantics.

## Sync Module Architecture

GitHub sync is split so the heavy sync engine never blocks the initial bundle:

- `src/db/syncConfig.ts` — lightweight, dependency-free config helpers
  (`getGitHubSyncConfig`, `saveGitHubSyncConfig`, `clearGitHubSyncConfig`,
  `isGitHubSyncConfigured`). Safe to import statically anywhere.
- `src/db/sync.ts` — the sync engine (`syncService.push/pull`). Imports
  Dexie, so it must only be reached dynamically.
- `src/db/syncLazy.ts` — `loadSyncService()`, a thin `await import('./sync')`
  wrapper. Call sites statically import the *loader* and await it, which lets
  Vite emit `sync.ts` as its own lazy chunk (no
  `[INEFFECTIVE_DYNAMIC_IMPORT]` warning).

## Testing

```bash
npm test        # Vitest + Testing Library (jsdom), 23 tests
npm run lint    # ESLint
npm run build   # tsc + vite build
```

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/KhanTheDaleK1/Type-A-Hoarding.git
   cd Type-A-Hoarding
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```
