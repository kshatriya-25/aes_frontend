// src/routing/RedirectIfAuthenticated.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';

export function RedirectIfAuthenticated({ children }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    // If the user is authenticated, redirect them away from the
    // login/register pages to the main dashboard.
    return <Navigate to="/" />;
  }

  return children;
}