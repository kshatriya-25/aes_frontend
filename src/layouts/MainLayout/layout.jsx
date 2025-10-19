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
      {/* 
        The Sidebar is a direct child of the flex container.
        Its own internal classes will handle its width and collapsing state.
      */}
      <Sidebar />

      {/* 
        This wrapper div contains the rest of the application.
        The dynamic margin-left is the key to preventing the overlap.
        It pushes the content to the right based on the sidebar's width.
      */}
      <div className="wrapper flex grow flex-col min-h-0">
        <Header />
        <main className="grow overflow-y-auto" role="content">
          {/* The Outlet renders the actual page component (e.g., HomePage, WorkflowEditorPage) */}
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}