// src/layouts/MainLayout/components/Header.jsx

import { Link } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
// No longer need useSettings or ChevronFirst

export function Header() {
  const { user, handleLogout } = useAuth();
  // The toggleSidebar function is now gone from here

  return (
    <header className="bg-[#0a192f] p-4 flex justify-between items-center border-b border-cyan-500/30 h-16">
      {/* The empty div on the left is a placeholder for a mobile menu button or breadcrumbs */}
      <div>
         {/* Mobile Menu Toggle would go here */}
      </div>
      
      <div className="flex items-center gap-4">
        <span className="text-cyan-400">Welcome, {user?.username}</span>
        <button onClick={handleLogout} className="bg-cyan-900 hover:bg-cyan-800 text-cyan-400 font-bold py-2 px-4 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)]">
          Logout
        </button>
      </div>
    </header>
  );
}