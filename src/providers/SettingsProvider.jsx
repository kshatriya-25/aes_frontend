// src/providers/SettingsProvider.jsx
import { createContext, useContext, useState, useMemo } from 'react';

const SettingsContext = createContext(null);

const initialSettings = {
  layouts: {
    MainLayout: {
      sidebarCollapse: false,      
      isMobileMenuOpen: false,
    }
  }
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(initialSettings);

  const value = useMemo(() => ({
    settings,
    setOption: (path, value) => {
      setSettings(prev => {
        const keys = path.split('.');
        const newSettings = { ...prev };
        let current = newSettings;
        for (let i = 0; i < keys.length - 1; i++) {
          current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;
        return newSettings;
      });
    },
  }), [settings]);

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};