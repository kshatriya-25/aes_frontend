// src/layouts/MainLayout/components/Header.jsx

import { Link } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
// No longer need useSettings or ChevronFirst

export function Header() {
  const { user, handleLogout } = useAuth();
  // The toggleSidebar function is now gone from here

  return (
    <header className="bg-white p-4 flex justify-between items-center border-b border-gray-200 h-16">
      {/* The empty div on the left is a placeholder for a mobile menu button or breadcrumbs */}
      <div>
         {/* Mobile Menu Toggle would go here */}
      </div>
      
      <div className="flex items-center gap-4">
        <span>Welcome, {user?.username}</span>
        <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
          Logout
        </button>
      </div>
    </header>
  );
}