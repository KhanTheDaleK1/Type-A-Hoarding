/**
 * Dynamic loader for the heavy GitHub sync engine.
 *
 * `sync.ts` statically imports the Dexie `db` module, so it must only ever
 * be reached through `await import()` from here. Statically importing
 * `syncService` from hot paths (Dashboard, Settings, hooks) defeats Vite
 * code-splitting and triggers [INEFFECTIVE_DYNAMIC_IMPORT].
 *
 * Usage:
 *   const { syncService } = await import('../db/syncLazy');
 *   await syncService.push();
 *
 * Lightweight config helpers live in `./syncConfig` (no db import) and are
 * safe to import statically.
 */
export async function loadSyncService() {
  const { syncService } = await import('./sync');
  return syncService;
}
