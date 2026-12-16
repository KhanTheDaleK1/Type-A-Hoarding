import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('../db', () => ({
  db: {
    collections: {
      toArray: vi.fn(async () => []),
      get: vi.fn(async () => undefined),
      add: vi.fn(async () => undefined),
      put: vi.fn(async () => undefined),
      clear: vi.fn(async () => undefined),
      bulkAdd: vi.fn(async () => undefined),
    },
    items: {
      toArray: vi.fn(async () => []),
      get: vi.fn(async () => undefined),
      add: vi.fn(async () => undefined),
      put: vi.fn(async () => undefined),
      clear: vi.fn(async () => undefined),
      bulkAdd: vi.fn(async () => undefined),
    },
  },
}));

import { syncService } from '../sync';
import { saveGitHubSyncConfig } from '../syncConfig';

describe('syncService', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('push/pull throw when no config is saved', async () => {
    await expect(syncService.push()).rejects.toThrow('GitHub sync not configured');
    await expect(syncService.pull()).rejects.toThrow('GitHub sync not configured');
  });

  it('pull throws "No backup found" on 404', async () => {
    saveGitHubSyncConfig({ token: 't', owner: 'o', repo: 'r', path: 'hoard_backup.json' });
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: false,
      status: 404,
      text: async () => 'Not Found',
      json: async () => ({}),
    })));
    await expect(syncService.pull()).rejects.toThrow('No backup found in repository.');
  });

  it('push PUTs base64 content and returns the API response', async () => {
    saveGitHubSyncConfig({ token: 't', owner: 'o', repo: 'r', path: 'hoard_backup.json' });
    const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.method === 'PUT') {
        const body = JSON.parse(init.body as string);
        expect(typeof body.content).toBe('string');
        expect(body.content.length).toBeGreaterThan(0);
        return { ok: true, status: 201, json: async () => ({ content: { sha: 'abc' } }) };
      }
      return { ok: false, status: 404, json: async () => ({}), text: async () => '' };
    });
    vi.stubGlobal('fetch', fetchMock);
    const result = await syncService.push();
    expect(result).toEqual({ content: { sha: 'abc' } });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
