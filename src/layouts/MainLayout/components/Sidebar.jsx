// src/layouts/MainLayout/components/Sidebar.jsx
import { useSettings } from '@/providers/SettingsProvider';
import { cn } from '@/lib/utils';
import { SidebarMenu } from './SidebarMenu';
import { SidebarHeader } from './SidebarHeader';

export function Sidebar() {
  const { settings } = useSettings();
  const collapsed = settings.layouts.MainLayout.sidebarCollapse;

  return (
    <aside className={cn(
        'bg-[#0a192f] border-r border-cyan-500/30 flex-shrink-0 flex flex-col z-20 transition-all duration-300',
        // --- Desktop classes ---
        'hidden lg:flex', // Hide on mobile by default
        collapsed ? 'w-20' : 'w-64'
    )}>
        <SidebarHeader />
        <div className="overflow-y-auto">
            <SidebarMenu collapsed={collapsed} />
        </div>
    </aside>
  );
}