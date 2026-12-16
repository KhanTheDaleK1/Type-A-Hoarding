import { describe, it, expect } from 'vitest';
import { loadSyncService } from '../syncLazy';
import { getGitHubSyncConfig } from '../syncConfig';

describe('loadSyncService (dynamic loader)', () => {
  it('resolves to the sync engine with push/pull/getConfig/saveConfig', async () => {
    const syncService = await loadSyncService();
    expect(typeof syncService.push).toBe('function');
    expect(typeof syncService.pull).toBe('function');
    expect(typeof syncService.getConfig).toBe('function');
    expect(typeof syncService.saveConfig).toBe('function');
  });

  it('delegates getConfig/saveConfig to syncConfig (shared localStorage key)', async () => {
    const syncService = await loadSyncService();
    const cfg = { token: 't', owner: 'o', repo: 'r', path: 'hoard_backup.json' };
    localStorage.clear();
    syncService.saveConfig(cfg);
    expect(getGitHubSyncConfig()).toEqual(cfg);
    expect(syncService.getConfig()).toEqual(cfg);
  });
});
