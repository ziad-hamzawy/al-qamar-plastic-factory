import React, { createContext, useContext, useState, useEffect } from 'react';
import { localDb, subscribeToCollection, Settings } from '../services/localDb';

const defaultSettings: Settings = {
  siteName: 'ALQamar Factory',
  siteEmail: 'info@alqamar-factory.com',
  sitePhone: '01050001968',
  siteAddress: '12 Al Suwaidi St, Shubra Al-Khaimah, First, Qalyubia, Egypt',
  enableNotifications: true,
  maintenanceMode: false,
  language: 'ar',
  heroVideoUrl: '',
  aboutHeaderImage: '',
  locationBannerImage: ''
};

const SettingsContext = createContext<{
  settings: Settings;
  loading: boolean;
}>({
  settings: defaultSettings,
  loading: true
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = () => {
      setSettings(localDb.getSettings());
      setLoading(false);
    };

    fetchSettings();

    const unsubscribe = subscribeToCollection('settings', fetchSettings);
    return () => unsubscribe();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
