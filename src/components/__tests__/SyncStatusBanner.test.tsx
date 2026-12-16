import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { SyncStatusBanner } from '../SyncStatusBanner';

describe('SyncStatusBanner', () => {
  it('renders nothing when online and not syncing', () => {
    vi.stubGlobal('navigator', { onLine: true });
    const { container } = render(<SyncStatusBanner />);
    expect(container.firstChild).toBeNull();
  });

  it('renders offline banner when offline', () => {
    vi.stubGlobal('navigator', { onLine: false });
    render(<SyncStatusBanner />);
    const banner = screen.getByRole('status');
    expect(banner).toHaveTextContent('Offline - Changes saved locally');
    expect(banner.className).toContain('bg-red-500');
  });

  it('renders syncing banner when sync event is dispatched', () => {
    vi.stubGlobal('navigator', { onLine: true });
    render(<SyncStatusBanner />);
    
    act(() => {
      window.dispatchEvent(new Event('sync-start'));
    });

    const banner = screen.getByRole('status');
    expect(banner).toHaveTextContent('Syncing to GitHub...');
    expect(banner.className).toContain('bg-blue-500');

    act(() => {
      window.dispatchEvent(new Event('sync-end'));
    });

    expect(screen.queryByRole('status')).toBeNull();
  });
});
