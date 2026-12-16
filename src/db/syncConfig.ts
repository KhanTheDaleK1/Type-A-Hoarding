export interface GitHubSyncConfig {
  token: string;
  owner: string;
  repo: string;
  path: string;
}

export const GITHUB_CONFIG_KEY = 'hoarding_github_config';

export function getGitHubSyncConfig(): GitHubSyncConfig | null {
  try {
    const config = localStorage.getItem(GITHUB_CONFIG_KEY);
    return config ? (JSON.parse(config) as GitHubSyncConfig) : null;
  } catch {
    return null;
  }
}

export function saveGitHubSyncConfig(config: GitHubSyncConfig): void {
  localStorage.setItem(GITHUB_CONFIG_KEY, JSON.stringify(config));
}

export function clearGitHubSyncConfig(): void {
  localStorage.removeItem(GITHUB_CONFIG_KEY);
}

export function isGitHubSyncConfigured(config: GitHubSyncConfig | null): config is GitHubSyncConfig {
  return Boolean(config?.token && config?.owner && config?.repo && config?.path);
}
