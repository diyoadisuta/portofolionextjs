'use client';

import { useState, useEffect, useCallback } from 'react';
import { GitHubConfig, RepoOverride } from '@/lib/cms-types';
import { saveSiteSetting, upsertRepoOverride, deleteRepoOverride } from '@/lib/cms';

interface LiveRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  url: string;
}

interface PortfolioEditorProps {
  initialConfig: GitHubConfig;
  initialOverrides: RepoOverride[];
  onConfigSaved: (cfg: GitHubConfig) => void;
  onOverridesChanged: () => Promise<void>;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

export default function PortfolioEditor({
  initialConfig,
  initialOverrides,
  onConfigSaved,
  onOverridesChanged,
  notify,
}: PortfolioEditorProps) {
  const [config, setConfig] = useState<GitHubConfig>(initialConfig);
  const [savingConfig, setSavingConfig] = useState(false);

  const [liveRepos, setLiveRepos] = useState<LiveRepo[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [editingRepo, setEditingRepo] = useState<RepoOverride | null>(null);
  const [topicsInput, setTopicsInput] = useState('');
  const [savingRepo, setSavingRepo] = useState(false);

  const fetchLiveRepos = useCallback(async () => {
    try {
      setLoadingRepos(true);
      const query = config.username
        ? `?username=${encodeURIComponent(config.username)}`
        : '';
      const res = await fetch(`/api/github${query}`);
      if (!res.ok) throw new Error('Gagal memuat repo GitHub');
      const data: LiveRepo[] = await res.json();
      setLiveRepos(data);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memuat repo GitHub', 'error');
    } finally {
      setLoadingRepos(false);
    }
  }, [config.username, notify]);

  useEffect(() => {
    fetchLiveRepos();
  }, [fetchLiveRepos]);

  const overrideMap = new Map(initialOverrides.map((o) => [o.repo_name, o]));

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingConfig(true);
      await saveSiteSetting('github_config', config);
      onConfigSaved(config);
      notify('Konfigurasi Portfolio GitHub disimpan!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan konfigurasi', 'error');
    } finally {
      setSavingConfig(false);
    }
  };

  const openEditor = (repo: LiveRepo) => {
    const existing = overrideMap.get(repo.name);
    const draft: RepoOverride = existing
      ? { ...existing }
      : {
          repo_name: repo.name,
          title_override: '',
          description_override: '',
          topics_override: repo.topics || [],
          custom_category: '',
          featured: false,
          excluded: false,
          sort_order: 0,
        };
    setEditingRepo(draft);
    setTopicsInput((draft.topics_override || []).join(', '));
  };

  const handleSaveOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRepo) return;
    try {
      setSavingRepo(true);
      const payload: RepoOverride = {
        ...editingRepo,
        topics_override: topicsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      await upsertRepoOverride(payload);
      await onOverridesChanged();
      setEditingRepo(null);
      notify(`Override untuk "${payload.repo_name}" berhasil disimpan!`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan override repo', 'error');
    } finally {
      setSavingRepo(false);
    }
  };

  const handleResetOverride = async (repoName: string) => {
    try {
      await deleteRepoOverride(repoName);
      await onOverridesChanged();
      notify(`Override "${repoName}" direset ke bawaan GitHub.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal reset override', 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Portfolio Showcase (GitHub)</h2>
        <p className="text-sm text-slate-400">
          Atur judul, deskripsi kustom, kategori, status Featured, atau sembunyikan repo tertentu.
        </p>
      </div>

      {/* Section Header & Username Config */}
      <form
        onSubmit={handleSaveConfig}
        className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Pengaturan Section & Akun GitHub
          </h3>
          <button
            type="submit"
            disabled={savingConfig}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-50"
          >
            {savingConfig ? 'Menyimpan...' : 'Simpan Config'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              GitHub Username
            </label>
            <input
              type="text"
              value={config.username}
              onChange={(e) => setConfig({ ...config, username: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Badge Atas
            </label>
            <input
              type="text"
              value={config.badgeText}
              onChange={(e) => setConfig({ ...config, badgeText: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Heading Section
            </label>
            <input
              type="text"
              value={config.heading}
              onChange={(e) => setConfig({ ...config, heading: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Subtitle Section
            </label>
            <input
              type="text"
              value={config.subtitle}
              onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>
      </form>

      {/* Live Repos List */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Daftar Repository ({liveRepos.length})
          </h3>
          <button
            type="button"
            onClick={fetchLiveRepos}
            className="text-xs font-bold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700"
          >
            Refresh dari GitHub
          </button>
        </div>

        {loadingRepos ? (
          <p className="text-sm text-slate-400 py-6 text-center">Memuat repository dari GitHub...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveRepos.map((repo) => {
              const ov = overrideMap.get(repo.name);
              return (
                <div
                  key={repo.id}
                  className={`p-4 rounded-xl border transition-all ${
                    ov?.excluded
                      ? 'bg-slate-950/60 border-rose-500/30 opacity-60'
                      : ov?.featured
                      ? 'bg-slate-900/80 border-purple-500/40'
                      : 'bg-slate-900/50 border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-white text-sm">
                          {ov?.title_override || repo.name}
                        </span>
                        {ov?.featured && (
                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-purple-500/20 text-purple-300">
                            Featured
                          </span>
                        )}
                        {ov?.excluded && (
                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-rose-500/20 text-rose-300">
                            Hidden
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono">{repo.name}</span>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditor(repo)}
                        className="px-3 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs font-bold"
                      >
                        Edit
                      </button>
                      {ov && (
                        <button
                          type="button"
                          onClick={() => handleResetOverride(repo.name)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs"
                          title="Reset override"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {ov?.description_override || repo.description || 'Tidak ada deskripsi.'}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Override Modal */}
      {editingRepo && (
        <div
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setEditingRepo(null)}
        >
          <form
            onSubmit={handleSaveOverride}
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Edit Repo: <span className="text-purple-400 font-mono">{editingRepo.repo_name}</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingRepo(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Judul Custom (kosongkan untuk pakai nama repo asli)
              </label>
              <input
                type="text"
                value={editingRepo.title_override || ''}
                onChange={(e) =>
                  setEditingRepo({ ...editingRepo, title_override: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Kategori Custom (misal: 💻 Featured Web App)
              </label>
              <input
                type="text"
                value={editingRepo.custom_category || ''}
                onChange={(e) =>
                  setEditingRepo({ ...editingRepo, custom_category: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Deskripsi Custom
              </label>
              <textarea
                rows={3}
                value={editingRepo.description_override || ''}
                onChange={(e) =>
                  setEditingRepo({ ...editingRepo, description_override: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Topics / Tech Stack (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={topicsInput}
                onChange={(e) => setTopicsInput(e.target.value)}
                placeholder="Next.js, TypeScript, TailwindCSS"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2 text-sm text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingRepo.featured}
                  onChange={(e) =>
                    setEditingRepo({ ...editingRepo, featured: e.target.checked })
                  }
                  className="accent-purple-500 w-4 h-4"
                />
                Featured (tampil paling atas)
              </label>
              <label className="flex items-center gap-2 text-sm text-rose-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingRepo.excluded}
                  onChange={(e) =>
                    setEditingRepo({ ...editingRepo, excluded: e.target.checked })
                  }
                  className="accent-rose-500 w-4 h-4"
                />
                Sembunyikan repo
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingRepo(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingRepo}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold disabled:opacity-50"
              >
                {savingRepo ? 'Menyimpan...' : 'Simpan Override'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
