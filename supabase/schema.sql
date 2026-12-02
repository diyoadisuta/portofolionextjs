-- =============================================================================
-- Portfolio CMS Schema for Supabase
-- Run this script in Supabase Dashboard -> SQL Editor
-- =============================================================================

-- 1. Site Settings (JSONB key-value store for hero, about, services, contact, footer, github_config)
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. GitHub Repository Overrides
CREATE TABLE IF NOT EXISTS public.repo_overrides (
  repo_name TEXT PRIMARY KEY,
  title_override TEXT,
  description_override TEXT,
  topics_override TEXT[] DEFAULT '{}',
  custom_category TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  excluded BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Design Gallery Items
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  category TEXT NOT NULL DEFAULT 'Packaging',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_gallery_items_sort ON public.gallery_items (sort_order ASC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_gallery_items_category ON public.gallery_items (category);

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.repo_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (anyone visiting the portfolio can read)
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public read repo_overrides" ON public.repo_overrides;
CREATE POLICY "Public read repo_overrides"
  ON public.repo_overrides FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public read gallery_items" ON public.gallery_items;
CREATE POLICY "Public read gallery_items"
  ON public.gallery_items FOR SELECT
  USING (true);

-- Authenticated Write Policies (only logged-in admin users can insert/update/delete)
DROP POLICY IF EXISTS "Authenticated write site_settings" ON public.site_settings;
CREATE POLICY "Authenticated write site_settings"
  ON public.site_settings FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated write repo_overrides" ON public.repo_overrides;
CREATE POLICY "Authenticated write repo_overrides"
  ON public.repo_overrides FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated write gallery_items" ON public.gallery_items;
CREATE POLICY "Authenticated write gallery_items"
  ON public.gallery_items FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- =============================================================================
-- Storage Policies for PortoBucket (allows logged-in admin to upload/delete images)
-- =============================================================================

DROP POLICY IF EXISTS "Public read PortoBucket" ON storage.objects;
CREATE POLICY "Public read PortoBucket"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'PortoBucket');

DROP POLICY IF EXISTS "Authenticated upload PortoBucket" ON storage.objects;
CREATE POLICY "Authenticated upload PortoBucket"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'PortoBucket' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated update PortoBucket" ON storage.objects;
CREATE POLICY "Authenticated update PortoBucket"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'PortoBucket' AND auth.role() = 'authenticated')
  WITH CHECK (bucket_id = 'PortoBucket' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated delete PortoBucket" ON storage.objects;
CREATE POLICY "Authenticated delete PortoBucket"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'PortoBucket' AND auth.role() = 'authenticated');
