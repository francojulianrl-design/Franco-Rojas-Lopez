import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-[65] flex items-center gap-2 rounded-xl bg-[#11151D] border border-amber-400/40 px-3.5 py-2 text-xs font-semibold text-amber-200 shadow-xl"
    >
      <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
      <span>Sin conexión — usando datos guardados localmente</span>
    </div>
  );
};
