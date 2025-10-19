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
    <div className="flex items-center justify-between p-4 border-b border-gray-200 h-16">
      <Link
        to="/"
        className={cn('flex items-center gap-3 overflow-hidden transition-all duration-300')}
      >
        <span className="text-2xl flex-shrink-0">🚀</span>
        <span
          className={cn(
            'font-bold whitespace-nowrap transition-all duration-300',
            collapsed ? 'w-0 opacity-0' : 'w-32 opacity-100' // Animate the text
          )}
        >
          NextReach
        </span>
      </Link>

      {/* The Toggle Button is now here */}
      <button
        onClick={handleToggleClick}
        className="p-1.5 rounded-md hover:bg-gray-100 hidden lg:block"
      >
        <ChevronFirst
          className={cn(
            'transition-transform duration-300',
            collapsed && 'rotate-180'
          )}
        />
      </button>
    </div>
  );
}