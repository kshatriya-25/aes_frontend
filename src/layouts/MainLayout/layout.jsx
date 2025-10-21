// src/layouts/MainLayout/layout.jsx

import { Outlet } from 'react-router-dom';
import { useSettings } from '@/providers/SettingsProvider';
import { cn } from '@/lib/utils';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';

export function MainLayout() {
  const { settings } = useSettings();
  const collapsed = settings.layouts.MainLayout.sidebarCollapse;

  return (
    <div className="flex h-screen bg-[#0a192f]">
      
      <Sidebar />

     
      <div className="wrapper flex grow flex-col min-h-0">
        <Header />
        <main className="grow overflow-y-auto" role="content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}