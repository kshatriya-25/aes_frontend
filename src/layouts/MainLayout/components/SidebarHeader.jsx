// src/layouts/MainLayout/components/SidebarHeader.jsx

import { Link } from 'react-router-dom';
import { useSettings } from '@/providers/SettingsProvider';
import { cn } from '@/lib/utils';
import { ChevronFirst } from 'lucide-react';

export function SidebarHeader() {
  const { settings, setOption } = useSettings();
  const collapsed = settings.layouts.MainLayout.sidebarCollapse;

  const handleToggleClick = () => {
    setOption('layouts.MainLayout.sidebarCollapse', !collapsed);
  };

  return (
    <div className="flex items-center justify-between p-4 border-b border-cyan-500/30 h-16">
      <Link
        to="/"
        className={cn('flex items-center gap-3 overflow-hidden transition-all duration-300')}
      >
        <span className="text-2xl flex-shrink-0 text-cyan-400">🔒</span>
        <span
          className={cn(
            'font-bold text-cyan-400 whitespace-nowrap transition-all duration-300',
            collapsed ? 'w-0 opacity-0' : 'w-32 opacity-100' // Animate the text
          )}
        >
          CyberSec
        </span>
      </Link>

      {/* The Toggle Button is now here */}
      <button
        onClick={handleToggleClick}
        className="p-1.5 rounded-md hover:bg-cyan-900/50 hidden lg:block"
      >
        <ChevronFirst
          className={cn(
            'transition-transform duration-300 text-cyan-400',
            collapsed && 'rotate-180'
          )}
        />
      </button>
    </div>
  );
}