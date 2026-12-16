import { useState, useEffect } from 'react';

export const SyncStatusBanner = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Mocking sync detection for now - this should ideally be integrated with a global sync state
    const handleSyncStart = () => setIsSyncing(true);
    const handleSyncEnd = () => setIsSyncing(false);
    
    window.addEventListener('sync-start', handleSyncStart);
    window.addEventListener('sync-end', handleSyncEnd);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('sync-start', handleSyncStart);
      window.removeEventListener('sync-end', handleSyncEnd);
    };
  }, []);

  if (isOnline && !isSyncing) return null;

  return (
    <div 
      role="status" 
      className={`fixed top-0 left-0 right-0 p-2 text-center text-sm font-bold ${
        !isOnline ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
      }`}
    >
      {!isOnline ? 'Offline - Changes saved locally' : 'Syncing to GitHub...'}
    </div>
  );
};
