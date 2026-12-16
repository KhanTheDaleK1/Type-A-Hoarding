import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  Skeleton,
  SkeletonText,
  SkeletonCard,
  SkeletonItemRow,
  DashboardSkeleton,
  CollectionSkeleton,
  ItemDetailSkeleton,
  LocationsSkeleton,
} from '../Skeleton';

describe('Skeleton', () => {
  it('renders a status element with default label and shimmer class', () => {
    render(<Skeleton className="h-4 w-full" />);
    const el = screen.getByTestId('skeleton');
    expect(el).toHaveAttribute('role', 'status');
    expect(el).toHaveAttribute('aria-label', 'Loading');
    expect(el).toHaveAttribute('aria-busy', 'true');
    expect(el.className).toContain('skeleton-shimmer');
    expect(el.className).toContain('h-4');
  });

  it('uses a custom label when provided', () => {
    render(<Skeleton label="Loading movies" />);
    expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-label', 'Loading movies');
  });

  it('SkeletonText renders the requested number of lines, last one shorter', () => {
    render(<SkeletonText lines={4} />);
    const group = screen.getByTestId('skeleton-text-group');
    const bars = group.querySelectorAll('[data-testid="skeleton"]');
    expect(bars).toHaveLength(4);
    expect(bars[3].className).toContain('w-2/3');
    expect(bars[0].className).toContain('w-full');
  });

  it('SkeletonCard and SkeletonItemRow expose loading semantics', () => {
    render(<SkeletonCard />);
    const card = screen.getByTestId('skeleton-card');
    expect(card).toHaveAttribute('aria-label', 'Loading collection');
    expect(card).toHaveAttribute('aria-busy', 'true');
  });

  it('SkeletonItemRow renders thumbnail + text placeholders', () => {
    render(<SkeletonItemRow />);
    const row = screen.getByTestId('skeleton-item-row');
    expect(row).toHaveAttribute('aria-label', 'Loading item');
    expect(row.querySelectorAll('[data-testid="skeleton"]')).toHaveLength(4);
  });
});

describe('Page skeletons', () => {
  it('DashboardSkeleton renders header + 6 cards', () => {
    render(<DashboardSkeleton />);
    expect(screen.getByTestId('dashboard-skeleton')).toBeInTheDocument();
    expect(screen.getAllByTestId('skeleton-card')).toHaveLength(6);
  });

  it('CollectionSkeleton renders 5 item rows', () => {
    render(<CollectionSkeleton />);
    expect(screen.getByTestId('collection-skeleton')).toBeInTheDocument();
    expect(screen.getAllByTestId('skeleton-item-row')).toHaveLength(5);
  });

  it('ItemDetailSkeleton renders cover + detail grid placeholders', () => {
    render(<ItemDetailSkeleton />);
    expect(screen.getByTestId('item-detail-skeleton')).toBeInTheDocument();
    expect(screen.getByTestId('item-detail-skeleton').querySelectorAll('[data-testid="skeleton"]').length)
      .toBeGreaterThanOrEqual(8);
  });

  it('LocationsSkeleton renders 4 location rows', () => {
    render(<LocationsSkeleton />);
    expect(screen.getByTestId('locations-skeleton')).toBeInTheDocument();
    expect(screen.getAllByTestId('skeleton-location-row')).toHaveLength(4);
  });
});
