import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiService } from '../services/api';

const GlobalSettingsContext = createContext();

export const useGlobalSettings = () => {
  const context = useContext(GlobalSettingsContext);
  if (!context) {
    throw new Error('useGlobalSettings must be used within a GlobalSettingsProvider');
  }
  return context;
};

export const GlobalSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    siteTitle: 'GMS IT Services & Consultancy',
    logo: null,
    footerText: '© 2024 GMS IT Services & Consultancy. All rights reserved.',
    socialLinks: [],
    defaultSEO: {
      metaTitle: 'GMS IT Services & Consultancy',
      metaDescription: 'Professional IT services and consultancy solutions for your business.',
      ogImage: null,
    },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGlobalSettings = async () => {
      try {
        const data = await apiService.getGlobalSettings();
        if (data) {
          setSettings(data);
        }
      } catch (err) {
        console.warn('Failed to fetch global settings, using defaults:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGlobalSettings();
  }, []);

  const value = {
    settings,
    loading,
    error,
    refreshSettings: async () => {
      setLoading(true);
      try {
        const data = await apiService.getGlobalSettings();
        if (data) {
          setSettings(data);
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    },
  };

  return (
    <GlobalSettingsContext.Provider value={value}>
      {children}
    </GlobalSettingsContext.Provider>
  );
};
