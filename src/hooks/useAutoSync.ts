import { useEffect, useRef } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { getGitHubSyncConfig, isGitHubSyncConfigured } from '../db/syncConfig';
import { loadSyncService } from '../db/syncLazy';

export const useAutoSync = () => {
  const collections = useLiveQuery(() => db.collections.toArray());
  const items = useLiveQuery(() => db.items.toArray());
  const firstLoad = useRef(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Check if sync is configured (lightweight static config — no db/sync engine load)
    const config = getGitHubSyncConfig();
    if (!isGitHubSyncConfigured(config)) {
      firstLoad.current = false;
      return;
    }

    if (firstLoad.current) {
      firstLoad.current = false;
      console.log('App loaded, checking for remote updates...');
      loadSyncService()
        .then((syncService) => syncService.pull(true))
        .catch(e => console.error('Initial pull failed:', e));
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      try {
        console.log('Auto-syncing to GitHub...');
        const syncService = await loadSyncService();
        await syncService.push();
      } catch (e) {
        console.error('Auto-sync failed:', e);
      }
    }, 5000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [collections, items]);
};
