'use client';

import { useState } from 'react';
import { ServicesContent, ServiceIconKey, ServiceItem } from '@/lib/cms-types';
import { saveSiteSetting } from '@/lib/cms';

interface ServicesEditorProps {
  initialData: ServicesContent;
  onSaved: (data: ServicesContent) => void;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

const ICON_OPTIONS: { value: ServiceIconKey; label: string }[] = [
  { value: 'box', label: 'Box (Packaging)' },
  { value: 'palette', label: 'Sun/Palette (Brand)' },
  { value: 'layout', label: 'Layout (Print/Banner)' },
  { value: 'target', label: 'Crop Marks (Prepress)' },
  { value: 'bulb', label: 'Bulb (Consultation)' },
  { value: 'pen', label: 'Pen (Custom Design)' },
];

const COLOR_OPTIONS: { value: string; label: string }[] = [
  { value: 'from-purple-500 to-indigo-500', label: 'Purple → Indigo' },
  { value: 'from-pink-500 to-rose-500', label: 'Pink → Rose' },
  { value: 'from-blue-500 to-cyan-500', label: 'Blue → Cyan' },
  { value: 'from-violet-500 to-purple-500', label: 'Violet → Purple' },
  { value: 'from-amber-500 to-orange-500', label: 'Amber → Orange' },
  { value: 'from-emerald-500 to-teal-500', label: 'Emerald → Teal' },
];

export default function ServicesEditor({ initialData, onSaved, notify }: ServicesEditorProps) {
  const [form, setForm] = useState<ServicesContent>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await saveSiteSetting('services', form);
      onSaved(form);
      notify('Daftar Services berhasil disimpan!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan Services', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateItem = (idx: number, patch: Partial<ServiceItem>) => {
    const next = [...form.items];
    next[idx] = { ...next[idx], ...patch };
    setForm({ ...form, items: next });
  };

  const addService = () => {
    setForm({
      ...form,
      items: [
        ...form.items,
        {
          title: 'Layanan Baru',
          description: 'Deskripsi singkat layanan.',
          features: ['Fitur 1', 'Fitur 2'],
          iconKey: 'box',
          color: 'from-purple-500 to-indigo-500',
        },
      ],
    });
  };

  const removeService = (idx: number) => {
    setForm({ ...form, items: form.items.filter((_, i) => i !== idx) });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Services Offered</h2>
          <p className="text-sm text-slate-400">Tambah, ubah, atau hapus kartu layanan beserta daftar fiturnya.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={addService}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-bold uppercase tracking-wider"
          >
            + Tambah Layanan
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Heading</label>
          <input
            type="text"
            value={form.heading}
            onChange={(e) => setForm({ ...form, heading: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Subtitle</label>
          <input
            type="text"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {form.items.map((item, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={item.title}
                onChange={(e) => updateItem(idx, { title: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:border-purple-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeService(idx)}
                className="px-2.5 py-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-bold"
              >
                Hapus
              </button>
            </div>

            <textarea
              rows={2}
              value={item.description}
              onChange={(e) => updateItem(idx, { description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs focus:border-purple-500 focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Ikon</label>
                <select
                  value={item.iconKey}
                  onChange={(e) => updateItem(idx, { iconKey: e.target.value as ServiceIconKey })}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:border-purple-500 focus:outline-none"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Gradien Warna</label>
                <select
                  value={item.color}
                  onChange={(e) => updateItem(idx, { color: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:border-purple-500 focus:outline-none"
                >
                  {COLOR_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                Fitur (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={item.features.join(', ')}
                onChange={(e) =>
                  updateItem(idx, {
                    features: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
