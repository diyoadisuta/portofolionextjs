'use client';

import { useState } from 'react';
import { HeroContent } from '@/lib/cms-types';
import { saveSiteSetting, uploadToPortoBucket } from '@/lib/cms';

interface HeroEditorProps {
  initialData: HeroContent;
  onSaved: (data: HeroContent) => void;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

export default function HeroEditor({ initialData, onSaved, notify }: HeroEditorProps) {
  const [form, setForm] = useState<HeroContent>(initialData);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const { publicUrl } = await uploadToPortoBucket(file, '');
      setForm((prev) => ({ ...prev, photoUrl: publicUrl }));
      notify('Foto profil berhasil diupload! Klik Simpan untuk menerapkan.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal upload foto', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await saveSiteSetting('hero', form);
      onSaved(form);
      notify('Konten Hero berhasil disimpan!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan Hero', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Hero Section</h2>
          <p className="text-sm text-slate-400">Ubah teks utama, badge status, CTA, dan foto profil.</p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
        >
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4 glass-panel p-6 rounded-2xl border border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Badge Atas
              </label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Status Badge (Bawah Foto)
              </label>
              <input
                type="text"
                value={form.statusText}
                onChange={(e) => setForm({ ...form, statusText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Nama Depan (Baris 1)
              </label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Nama Belakang (Baris 2)
              </label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Subtitle / Role
            </label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Deskripsi Singkat (Bio)
            </label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Tombol CTA Utama
              </label>
              <input
                type="text"
                value={form.primaryCtaLabel}
                onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Tombol CTA Kedua
              </label>
              <input
                type="text"
                value={form.secondaryCtaLabel}
                onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Photo Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            Foto Profil
          </label>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950 aspect-[3/4] max-h-72 mx-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={form.photoUrl}
              alt="Preview Foto Profil"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <label className="block w-full text-center px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold uppercase tracking-wider text-white cursor-pointer transition-colors">
              {uploading ? 'Mengupload...' : 'Upload Foto Baru'}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Atau URL Foto Langsung
            </label>
            <input
              type="url"
              value={form.photoUrl}
              onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-300 text-xs focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
