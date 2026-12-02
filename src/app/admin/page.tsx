'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { Session } from '@supabase/supabase-js';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import {
  fetchSiteContent,
  FetchSiteContentResult,
  seedDefaultContent,
} from '@/lib/cms';
import { DEFAULT_SITE_CONTENT } from '@/lib/cms-defaults';
import HeroEditor from '@/components/admin/HeroEditor';
import AboutEditor from '@/components/admin/AboutEditor';
import PortfolioEditor from '@/components/admin/PortfolioEditor';
import GalleryEditor from '@/components/admin/GalleryEditor';
import ServicesEditor from '@/components/admin/ServicesEditor';
import ContactFooterEditor from '@/components/admin/ContactFooterEditor';

type AdminTab =
  | 'overview'
  | 'hero'
  | 'about'
  | 'portfolio'
  | 'gallery'
  | 'services'
  | 'contact';

const NAV_TABS: { id: AdminTab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview & Setup', icon: '⚡' },
  { id: 'hero', label: 'Hero Section', icon: '🏠' },
  { id: 'about', label: 'About & Timeline', icon: '👤' },
  { id: 'portfolio', label: 'Portfolio (GitHub)', icon: '💻' },
  { id: 'gallery', label: 'Design Gallery', icon: '🖼️' },
  { id: 'services', label: 'Services', icon: '🛠️' },
  { id: 'contact', label: 'Contact & Footer', icon: '✉️' },
];

export default function AdminDashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [cmsState, setCmsState] = useState<FetchSiteContentResult>({
    content: DEFAULT_SITE_CONTENT,
    source: 'default',
    hasDbSettings: false,
    hasDbGallery: false,
    hasDbRepoOverrides: false,
  });
  const [loadingContent, setLoadingContent] = useState(true);
  const [seeding, setSeeding] = useState(false);

  // Toast notification
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const notify = useCallback((msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 4000);
  }, []);

  const loadCmsData = useCallback(async () => {
    setLoadingContent(true);
    const res = await fetchSiteContent();
    setCmsState(res);
    setLoadingContent(false);
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthChecked(true);
      setLoadingContent(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthChecked(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadCmsData();
    }
  }, [session, loadCmsData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    try {
      setAuthLoading(true);
      setAuthError(null);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  const handleSeedDefault = async () => {
    try {
      setSeeding(true);
      await seedDefaultContent();
      await loadCmsData();
      notify('Semua data default berhasil dimasukkan ke Supabase!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal seeding data', 'error');
    } finally {
      setSeeding(false);
    }
  };

  // --- State 1: Supabase env vars not configured ---
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl w-full glass-panel p-8 rounded-3xl border border-amber-500/30 space-y-5 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            Setup Diperlukan
          </div>
          <h1 className="text-3xl font-extrabold text-white">
            Konfigurasi Supabase Belum Diisi
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Untuk mengaktifkan Admin CMS Dashboard, silakan lengkapi langkah berikut:
          </p>
          <ol className="list-decimal list-inside space-y-2.5 text-sm text-slate-300">
            <li>
              Salin <code className="text-purple-300">.env.local.example</code> menjadi{' '}
              <code className="text-purple-300">.env.local</code> lalu isi{' '}
              <code className="text-pink-300">NEXT_PUBLIC_SUPABASE_URL</code> dan{' '}
              <code className="text-pink-300">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>.
            </li>
            <li>
              Jalankan SQL di <code className="text-purple-300">supabase/schema.sql</code> lewat{' '}
              <strong>Supabase Dashboard → SQL Editor</strong>.
            </li>
            <li>
              Buat 1 akun admin di <strong>Supabase → Authentication → Users</strong>.
            </li>
            <li>Restart dev server (<code className="text-purple-300">npm run dev</code>) lalu buka kembali halaman ini.</li>
          </ol>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold"
            >
              ← Kembali ke Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- State 2: Checking auth session ---
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">
        Memeriksa sesi login...
      </div>
    );
  }

  // --- State 3: Login Screen ---
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider">
              Portfolio CMS
            </span>
            <h1 className="text-3xl font-extrabold text-white">Admin Login</h1>
            <p className="text-xs text-slate-400">
              Masuk menggunakan akun Supabase Auth untuk mengelola konten portfolio.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@email.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white font-bold text-sm shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
            >
              {authLoading ? 'Memproses...' : 'Masuk ke CMS'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-800">
            <Link href="/" className="text-xs text-slate-400 hover:text-purple-300">
              ← Kembali ke Halaman Utama
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- State 4: Authenticated CMS Dashboard ---
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 lg:min-h-screen bg-slate-950/90 border-b lg:border-b-0 lg:border-r border-white/10 p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-400">
              Admin Panel
            </span>
            <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Portfolio CMS
            </h1>
            <p className="text-[11px] text-slate-500 truncate mt-0.5">{session.user.email}</p>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-gradient-to-r from-purple-500/25 to-pink-500/25 text-white border border-purple-500/40'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex lg:flex-col gap-2 pt-4 border-t border-slate-800">
          <Link
            href="/"
            className="flex-1 text-center px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 hover:text-white"
          >
            Lihat Website ↗
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-bold text-rose-300"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-6xl w-full mx-auto">
        {loadingContent ? (
          <div className="py-20 text-center text-slate-400 text-sm">Memuat data CMS...</div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-extrabold text-white">Overview & Setup</h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Kelola seluruh konten portfolio Anda tanpa perlu menyentuh kode.
                  </p>
                </div>

                {/* Status Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="glass-panel p-5 rounded-2xl border border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Site Settings DB
                    </span>
                    <p className={`text-lg font-extrabold mt-1 ${cmsState.hasDbSettings ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {cmsState.hasDbSettings ? 'Aktif (Supabase)' : 'Belum Di-seed (Default)'}
                    </p>
                  </div>
                  <div className="glass-panel p-5 rounded-2xl border border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Design Gallery
                    </span>
                    <p className="text-lg font-extrabold text-white mt-1">
                      {cmsState.content.galleryItems.length} Karya{' '}
                      <span className="text-xs font-normal text-slate-400">
                        ({cmsState.hasDbGallery ? 'DB' : 'Default'})
                      </span>
                    </p>
                  </div>
                  <div className="glass-panel p-5 rounded-2xl border border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      GitHub Overrides
                    </span>
                    <p className="text-lg font-extrabold text-white mt-1">
                      {cmsState.content.repoOverrides.length} Repo{' '}
                      <span className="text-xs font-normal text-slate-400">
                        ({cmsState.hasDbRepoOverrides ? 'DB' : 'Default'})
                      </span>
                    </p>
                  </div>
                </div>

                {/* 1-Click Seed Card */}
                <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-4">
                  <h3 className="text-lg font-bold text-white">
                    Migrasi / Seed Data Awal ke Supabase
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Klik tombol di bawah untuk menyalin seluruh konten bawaan (Hero, About, Skills, Timeline, Services, Contact, Footer, 9 GitHub Repo Overrides, dan 29 karya Design Gallery) ke tabel Supabase Anda. Aman dijalankan saat database masih kosong.
                  </p>
                  <button
                    type="button"
                    onClick={handleSeedDefault}
                    disabled={seeding}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
                  >
                    {seeding ? 'Mengimpor Data...' : 'Seed Default Content ke Supabase'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'hero' && (
              <HeroEditor
                initialData={cmsState.content.hero}
                onSaved={(hero) =>
                  setCmsState((prev) => ({
                    ...prev,
                    hasDbSettings: true,
                    content: { ...prev.content, hero },
                  }))
                }
                notify={notify}
              />
            )}

            {activeTab === 'about' && (
              <AboutEditor
                initialData={cmsState.content.about}
                onSaved={(about) =>
                  setCmsState((prev) => ({
                    ...prev,
                    hasDbSettings: true,
                    content: { ...prev.content, about },
                  }))
                }
                notify={notify}
              />
            )}

            {activeTab === 'portfolio' && (
              <PortfolioEditor
                initialConfig={cmsState.content.githubConfig}
                initialOverrides={cmsState.content.repoOverrides}
                onConfigSaved={(githubConfig) =>
                  setCmsState((prev) => ({
                    ...prev,
                    hasDbSettings: true,
                    content: { ...prev.content, githubConfig },
                  }))
                }
                onOverridesChanged={loadCmsData}
                notify={notify}
              />
            )}

            {activeTab === 'gallery' && (
              <GalleryEditor
                items={cmsState.content.galleryItems}
                hasDbGallery={cmsState.hasDbGallery}
                onChanged={loadCmsData}
                notify={notify}
              />
            )}

            {activeTab === 'services' && (
              <ServicesEditor
                initialData={cmsState.content.services}
                onSaved={(services) =>
                  setCmsState((prev) => ({
                    ...prev,
                    hasDbSettings: true,
                    content: { ...prev.content, services },
                  }))
                }
                notify={notify}
              />
            )}

            {activeTab === 'contact' && (
              <ContactFooterEditor
                initialContact={cmsState.content.contact}
                initialFooter={cmsState.content.footer}
                onSaved={(contact, footer) =>
                  setCmsState((prev) => ({
                    ...prev,
                    hasDbSettings: true,
                    content: { ...prev.content, contact, footer },
                  }))
                }
                notify={notify}
              />
            )}
          </>
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-2xl border text-sm font-semibold backdrop-blur-xl ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
              : 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
