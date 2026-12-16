import { describe, it, expect, beforeEach } from 'vitest';
import {
  getGitHubSyncConfig,
  saveGitHubSyncConfig,
  clearGitHubSyncConfig,
  isGitHubSyncConfigured,
  GITHUB_CONFIG_KEY,
  type GitHubSyncConfig,
} from '../syncConfig';

const sample: GitHubSyncConfig = {
  token: 'ghp_test',
  owner: 'octocat',
  repo: 'hoard-data',
  path: 'hoard_backup.json',
};

describe('syncConfig', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when no config stored', () => {
    expect(getGitHubSyncConfig()).toBeNull();
  });

  it('round-trips a config through localStorage', () => {
    saveGitHubSyncConfig(sample);
    expect(localStorage.getItem(GITHUB_CONFIG_KEY)).toContain('"owner":"octocat"');
    expect(getGitHubSyncConfig()).toEqual(sample);
  });

  it('clearGitHubSyncConfig removes the stored config', () => {
    saveGitHubSyncConfig(sample);
    clearGitHubSyncConfig();
    expect(getGitHubSyncConfig()).toBeNull();
    expect(localStorage.getItem(GITHUB_CONFIG_KEY)).toBeNull();
  });

  it('returns null (does not throw) on corrupt JSON', () => {
    localStorage.setItem(GITHUB_CONFIG_KEY, '{not-json');
    expect(() => getGitHubSyncConfig()).not.toThrow();
    expect(getGitHubSyncConfig()).toBeNull();
  });

  it('isGitHubSyncConfigured requires every field', () => {
    expect(isGitHubSyncConfigured(null)).toBe(false);
    expect(isGitHubSyncConfigured(sample)).toBe(true);
    expect(isGitHubSyncConfigured({ ...sample, token: '' })).toBe(false);
    expect(isGitHubSyncConfigured({ ...sample, owner: '' })).toBe(false);
    expect(isGitHubSyncConfigured({ ...sample, repo: '' })).toBe(false);
    expect(isGitHubSyncConfigured({ ...sample, path: '' })).toBe(false);
  });
});
