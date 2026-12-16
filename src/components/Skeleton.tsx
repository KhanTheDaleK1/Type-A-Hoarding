import React from 'react';

export interface SkeletonProps {
  className?: string;
  label?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', label }) => (
  <div
    role="status"
    aria-label={label ?? 'Loading'}
    aria-busy="true"
    data-testid="skeleton"
    className={`skeleton-shimmer rounded-lg bg-bg-secondary ${className}`}
  />
);

export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({
  lines = 3,
  className = '',
}) => (
  <div className={`space-y-2 ${className}`} data-testid="skeleton-text-group">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className={`h-4 ${i === lines - 1 && lines > 1 ? 'w-2/3' : 'w-full'}`}
      />
    ))}
  </div>
);

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`p-6 bg-bg-secondary rounded-3xl border border-border skeleton-shimmer ${className}`}
    data-testid="skeleton-card"
    role="status"
    aria-label="Loading collection"
    aria-busy="true"
  >
    <Skeleton className="h-12 w-12 rounded-2xl mb-4" />
    <Skeleton className="h-6 w-3/4 mb-2" />
    <Skeleton className="h-4 w-1/2 mb-4" />
    <Skeleton className="h-4 w-full" />
  </div>
);

export const SkeletonItemRow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`flex gap-4 p-4 bg-bg-secondary rounded-xl border border-border skeleton-shimmer ${className}`}
    data-testid="skeleton-item-row"
    role="status"
    aria-label="Loading item"
    aria-busy="true"
  >
    <Skeleton className="w-20 h-28 md:w-[120px] md:h-40 rounded-lg shrink-0" />
    <div className="flex-grow space-y-3 py-1">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="dashboard pb-20" data-testid="dashboard-skeleton" aria-busy="true">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
      <div className="space-y-2">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="h-12 w-full md:w-64 rounded-2xl" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
);

export const CollectionSkeleton: React.FC = () => (
  <div className="collection-view pb-20" data-testid="collection-skeleton" aria-busy="true">
    <div className="flex items-center gap-3 py-4 mb-6">
      <Skeleton className="h-11 w-11 rounded-xl" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
    <div className="space-y-4 px-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <SkeletonItemRow key={i} />
      ))}
    </div>
  </div>
);

export const ItemDetailSkeleton: React.FC = () => (
  <div className="item-detail max-w-4xl mx-auto" data-testid="item-detail-skeleton" aria-busy="true">
    <div className="flex items-center gap-2 py-4 mb-8">
      <Skeleton className="h-11 w-11 rounded-xl" />
      <Skeleton className="h-7 w-64" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
      <Skeleton className="aspect-[2/3] w-full rounded-2xl" />
      <div className="space-y-6">
        <SkeletonText lines={4} />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-2xl" />
          ))}
        </div>
        <SkeletonText lines={3} />
      </div>
    </div>
  </div>
);

export const LocationsSkeleton: React.FC = () => (
  <div className="pb-20" data-testid="locations-skeleton" aria-busy="true">
    <div className="flex items-center gap-3 py-4 mb-2">
      <Skeleton className="h-11 w-11 rounded-xl" />
      <Skeleton className="h-7 w-56" />
    </div>
    <div className="p-4 space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-bg-secondary border border-border p-4 rounded-xl flex items-center justify-between skeleton-shimmer"
          data-testid="skeleton-location-row"
        >
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-56" />
          </div>
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      ))}
    </div>
  </div>
);
