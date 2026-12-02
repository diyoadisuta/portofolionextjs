import { getSupabaseClient } from './supabase';
import { DEFAULT_SITE_CONTENT } from './cms-defaults';
import {
  GalleryItem,
  RepoOverride,
  SiteContent,
} from './cms-types';

export type SiteSettingKey =
  | 'hero'
  | 'about'
  | 'services'
  | 'contact'
  | 'footer'
  | 'github_config';

export interface FetchSiteContentResult {
  content: SiteContent;
  source: 'supabase' | 'default';
  hasDbSettings: boolean;
  hasDbGallery: boolean;
  hasDbRepoOverrides: boolean;
}

/**
 * Fetches all portfolio CMS content from Supabase with graceful fallback
 * to DEFAULT_SITE_CONTENT when Supabase is unconfigured or tables are empty.
 */
export async function fetchSiteContent(): Promise<FetchSiteContentResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      content: DEFAULT_SITE_CONTENT,
      source: 'default',
      hasDbSettings: false,
      hasDbGallery: false,
      hasDbRepoOverrides: false,
    };
  }

  try {
    const [settingsRes, overridesRes, galleryRes] = await Promise.all([
      supabase.from('site_settings').select('key, value'),
      supabase
        .from('repo_overrides')
        .select('*')
        .order('sort_order', { ascending: true }),
      supabase
        .from('gallery_items')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
    ]);

    const settingsMap: Record<string, unknown> = {};
    const hasDbSettings =
      !settingsRes.error &&
      Array.isArray(settingsRes.data) &&
      settingsRes.data.length > 0;

    if (hasDbSettings && settingsRes.data) {
      for (const row of settingsRes.data) {
        settingsMap[row.key] = row.value;
      }
    }

    const hasDbRepoOverrides =
      !overridesRes.error &&
      Array.isArray(overridesRes.data) &&
      overridesRes.data.length > 0;

    const hasDbGallery =
      !galleryRes.error &&
      Array.isArray(galleryRes.data) &&
      galleryRes.data.length > 0;

    const content: SiteContent = {
      hero: (settingsMap.hero as SiteContent['hero']) || DEFAULT_SITE_CONTENT.hero,
      about: (settingsMap.about as SiteContent['about']) || DEFAULT_SITE_CONTENT.about,
      services:
        (settingsMap.services as SiteContent['services']) ||
        DEFAULT_SITE_CONTENT.services,
      contact:
        (settingsMap.contact as SiteContent['contact']) ||
        DEFAULT_SITE_CONTENT.contact,
      footer:
        (settingsMap.footer as SiteContent['footer']) ||
        DEFAULT_SITE_CONTENT.footer,
      githubConfig:
        (settingsMap.github_config as SiteContent['githubConfig']) ||
        DEFAULT_SITE_CONTENT.githubConfig,
      repoOverrides: hasDbRepoOverrides
        ? (overridesRes.data as RepoOverride[])
        : DEFAULT_SITE_CONTENT.repoOverrides,
      galleryItems: hasDbGallery
        ? (galleryRes.data as GalleryItem[])
        : DEFAULT_SITE_CONTENT.galleryItems,
    };

    const anyDbData = hasDbSettings || hasDbRepoOverrides || hasDbGallery;
    return {
      content,
      source: anyDbData ? 'supabase' : 'default',
      hasDbSettings,
      hasDbGallery,
      hasDbRepoOverrides,
    };
  } catch (error) {
    console.warn('CMS fetch failed, using default content:', error);
    return {
      content: DEFAULT_SITE_CONTENT,
      source: 'default',
      hasDbSettings: false,
      hasDbGallery: false,
      hasDbRepoOverrides: false,
    };
  }
}

export async function saveSiteSetting<T>(key: SiteSettingKey, value: T): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { error } = await supabase.from('site_settings').upsert(
    {
      key,
      value,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );

  if (error) throw new Error(error.message);
}

export async function upsertRepoOverride(override: RepoOverride): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { error } = await supabase.from('repo_overrides').upsert(
    {
      repo_name: override.repo_name,
      title_override: override.title_override || null,
      description_override: override.description_override || null,
      topics_override: override.topics_override || [],
      custom_category: override.custom_category || null,
      featured: Boolean(override.featured),
      excluded: Boolean(override.excluded),
      sort_order: override.sort_order ?? 0,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'repo_name' }
  );

  if (error) throw new Error(error.message);
}

export async function deleteRepoOverride(repoName: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { error } = await supabase
    .from('repo_overrides')
    .delete()
    .eq('repo_name', repoName);

  if (error) throw new Error(error.message);
}

export async function createGalleryItem(item: {
  name: string;
  image_url: string;
  storage_path?: string | null;
  category: string;
  sort_order?: number;
}): Promise<GalleryItem> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { data, error } = await supabase
    .from('gallery_items')
    .insert({
      name: item.name,
      image_url: item.image_url,
      storage_path: item.storage_path || null,
      category: item.category,
      sort_order: item.sort_order ?? 0,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as GalleryItem;
}

export async function updateGalleryItem(
  id: string,
  updates: Partial<Pick<GalleryItem, 'name' | 'category' | 'sort_order' | 'image_url' | 'storage_path'>>
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { error } = await supabase
    .from('gallery_items')
    .update(updates)
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function deleteGalleryItem(
  id: string,
  storagePath?: string | null,
  deleteFromStorage = false
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const { error } = await supabase.from('gallery_items').delete().eq('id', id);
  if (error) throw new Error(error.message);

  if (deleteFromStorage && storagePath) {
    await supabase.storage.from('PortoBucket').remove([storagePath]);
  }
}

export async function uploadToPortoBucket(
  file: File,
  folder: 'Portofolio' | '' = 'Portofolio'
): Promise<{ publicUrl: string; storagePath: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const uniqueName = `${Date.now()}-${safeName}`;
  const storagePath = folder ? `${folder}/${uniqueName}` : uniqueName;

  const { error: uploadError } = await supabase.storage
    .from('PortoBucket')
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from('PortoBucket').getPublicUrl(storagePath);
  return { publicUrl: data.publicUrl, storagePath };
}

/**
 * Seeds Supabase tables with all DEFAULT_SITE_CONTENT entries.
 * Safe to run on an empty database (or to reset settings/overrides).
 */
export async function seedDefaultContent(): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase belum dikonfigurasi di .env.local');

  const now = new Date().toISOString();

  // 1. Seed site_settings
  const settingsRows = [
    { key: 'hero', value: DEFAULT_SITE_CONTENT.hero, updated_at: now },
    { key: 'about', value: DEFAULT_SITE_CONTENT.about, updated_at: now },
    { key: 'services', value: DEFAULT_SITE_CONTENT.services, updated_at: now },
    { key: 'contact', value: DEFAULT_SITE_CONTENT.contact, updated_at: now },
    { key: 'footer', value: DEFAULT_SITE_CONTENT.footer, updated_at: now },
    { key: 'github_config', value: DEFAULT_SITE_CONTENT.githubConfig, updated_at: now },
  ];

  const { error: settingsErr } = await supabase
    .from('site_settings')
    .upsert(settingsRows, { onConflict: 'key' });
  if (settingsErr) throw new Error(`site_settings: ${settingsErr.message}`);

  // 2. Seed repo_overrides
  const repoRows = DEFAULT_SITE_CONTENT.repoOverrides.map((r) => ({
    repo_name: r.repo_name,
    title_override: r.title_override || null,
    description_override: r.description_override || null,
    topics_override: r.topics_override || [],
    custom_category: r.custom_category || null,
    featured: r.featured,
    excluded: r.excluded,
    sort_order: r.sort_order ?? 0,
    updated_at: now,
  }));

  const { error: repoErr } = await supabase
    .from('repo_overrides')
    .upsert(repoRows, { onConflict: 'repo_name' });
  if (repoErr) throw new Error(`repo_overrides: ${repoErr.message}`);

  // 3. Seed gallery_items only if table is currently empty (prevents duplicates)
  const { count, error: countErr } = await supabase
    .from('gallery_items')
    .select('id', { count: 'exact', head: true });
  if (countErr) throw new Error(`gallery_items count: ${countErr.message}`);

  if (!count || count === 0) {
    const galleryRows = DEFAULT_SITE_CONTENT.galleryItems.map((item) => ({
      name: item.name,
      image_url: item.image_url,
      storage_path: item.storage_path || null,
      category: item.category,
      sort_order: item.sort_order,
    }));

    const { error: galleryErr } = await supabase
      .from('gallery_items')
      .insert(galleryRows);
    if (galleryErr) throw new Error(`gallery_items: ${galleryErr.message}`);
  }
}
