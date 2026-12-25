'use client';

import React, { createContext, useContext } from 'react';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '@/lib/site-config';

const SiteConfigContext = createContext<SiteConfig>(DEFAULT_SITE_CONFIG);

export const SiteConfigProvider: React.FC<{
  initialConfig: SiteConfig;
  children: React.ReactNode;
}> = ({ initialConfig, children }) => {
  return (
    <SiteConfigContext.Provider value={initialConfig || DEFAULT_SITE_CONFIG}>
      {children}
    </SiteConfigContext.Provider>
  );
};

export const useSiteConfig = () => useContext(SiteConfigContext);
