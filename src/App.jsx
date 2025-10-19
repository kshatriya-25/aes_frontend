// File: src/App.jsx

import { AppRouting } from './routing/AppRouting';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './providers/AuthProvider'; 
import { SettingsProvider } from './providers/SettingsProvider';
import { CyberSecurityProvider } from './providers/CyberSecurityProvider';

// Create the client instance
const queryClient = new QueryClient();

export function App() {
  return (
    // Wrap your app in the provider
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider> 
          <SettingsProvider>
            <CyberSecurityProvider>
              <AppRouting />
            </CyberSecurityProvider>
          </SettingsProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}