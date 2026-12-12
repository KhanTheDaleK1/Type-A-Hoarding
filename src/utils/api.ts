export const DEFAULT_API_URL = 'https://hoardbackend.beechem.dev';

export const getApiBaseUrl = (): string => {
  const saved = localStorage.getItem('hoarding_api_url');
  if (saved === null) return DEFAULT_API_URL;
  return saved.trim().replace(/\/$/, '');
};

export const getApiUrl = (path: string): string => {
  const base = getApiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
};

export const formatSortTitle = (title: string): string => {
  const trimmed = title.trim();
  const match = trimmed.match(/^(The|A|An)\s+/i);
  if (!match) return trimmed;
  return `${trimmed.slice(match[0].length)}, ${match[1]}`;
};

export const getErrorMessage = (error: unknown, fallback = 'An unexpected error occurred.'): string => {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string' && error) return error;
  return fallback;
};
