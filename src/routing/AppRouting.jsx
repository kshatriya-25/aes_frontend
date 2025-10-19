// src/routing/AppRouting.jsx
import { Routes, Route } from 'react-router-dom';

import { LoginPage } from '@/pages/LoginPage';

import { HomePage } from '@/pages/HomePage';
import { AesSimulationPage } from '@/pages/aes/AesSimulationPage';

import { ProtectedRoute } from './ProtectedRoute';
import { FileCryptoPage } from '@/pages/FileCryptoPage';
import { RedirectIfAuthenticated } from './RedirectIfAuthenticated';
import { MainLayout } from '@/layouts/MainLayout/layout'; // <-- VERIFY THIS PATH

export function AppRouting() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<RedirectIfAuthenticated><LoginPage /></RedirectIfAuthenticated>} />


      {/* Protected routes */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<HomePage />} />
        <Route path="/aes-simulation" element={<AesSimulationPage />} />
      <Route path="/file-crypto" element={<FileCryptoPage />} />

      </Route>
    </Routes>
  );
}