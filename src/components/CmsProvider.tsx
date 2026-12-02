'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { SiteContent } from '@/lib/cms-types';
import { DEFAULT_SITE_CONTENT } from '@/lib/cms-defaults';
import { fetchSiteContent } from '@/lib/cms';

interface CmsContextValue {
  content: SiteContent;
  source: 'supabase' | 'default';
  loading: boolean;
  refresh: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue>({
  content: DEFAULT_SITE_CONTENT,
  source: 'default',
  loading: false,
  refresh: async () => {},
});

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [source, setSource] = useState<'supabase' | 'default'>('default');
  const [loading, setLoading] = useState(true);

  const loadContent = useCallback(async () => {
    try {
      const result = await fetchSiteContent();
      setContent(result.content);
      setSource(result.source);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  return (
    <CmsContext.Provider value={{ content, source, loading, refresh: loadContent }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return useContext(CmsContext);
}
