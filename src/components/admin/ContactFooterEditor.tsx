'use client';

import { useState } from 'react';
import {
  ContactContent,
  FooterContent,
  ContactIconKey,
  AvailabilityItem,
} from '@/lib/cms-types';
import { saveSiteSetting } from '@/lib/cms';

interface ContactFooterEditorProps {
  initialContact: ContactContent;
  initialFooter: FooterContent;
  onSaved: (contact: ContactContent, footer: FooterContent) => void;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

const ICON_OPTIONS: { value: ContactIconKey; label: string }[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'WhatsApp / Phone' },
  { value: 'globe', label: 'LinkedIn / Website' },
  { value: 'github', label: 'GitHub' },
  { value: 'instagram', label: 'Instagram' },
];

export default function ContactFooterEditor({
  initialContact,
  initialFooter,
  onSaved,
  notify,
}: ContactFooterEditorProps) {
  const [contact, setContact] = useState<ContactContent>(initialContact);
  const [footer, setFooter] = useState<FooterContent>(initialFooter);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await Promise.all([
        saveSiteSetting('contact', contact),
        saveSiteSetting('footer', footer),
      ]);
      onSaved(contact, footer);
      notify('Konten Contact & Footer berhasil disimpan!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan Contact & Footer', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Contact & Footer</h2>
          <p className="text-sm text-slate-400">
            Ubah saluran kontak, status ketersediaan kerja, dan link sosial media di footer.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
        >
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      {/* Contact Channels */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Contact Channels
          </h3>
          <button
            type="button"
            onClick={() =>
              setContact({
                ...contact,
                channels: [
                  ...contact.channels,
                  { title: 'Channel Baru', value: '', link: 'https://', iconKey: 'globe' },
                ],
              })
            }
            className="text-xs font-bold text-purple-400 hover:text-purple-300"
          >
            + Tambah Channel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Heading</label>
            <input
              type="text"
              value={contact.heading}
              onChange={(e) => setContact({ ...contact, heading: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Subtitle</label>
            <input
              type="text"
              value={contact.subtitle}
              onChange={(e) => setContact({ ...contact, subtitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-3">
          {contact.channels.map((ch, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <select
                value={ch.iconKey}
                onChange={(e) => {
                  const next = [...contact.channels];
                  next[idx] = { ...next[idx], iconKey: e.target.value as ContactIconKey };
                  setContact({ ...contact, channels: next });
                }}
                className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              >
                {ICON_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Label"
                value={ch.title}
                onChange={(e) => {
                  const next = [...contact.channels];
                  next[idx] = { ...next[idx], title: e.target.value };
                  setContact({ ...contact, channels: next });
                }}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              />
              <input
                type="text"
                placeholder="Teks tampil"
                value={ch.value}
                onChange={(e) => {
                  const next = [...contact.channels];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setContact({ ...contact, channels: next });
                }}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="URL / mailto:"
                  value={ch.link}
                  onChange={(e) => {
                    const next = [...contact.channels];
                    next[idx] = { ...next[idx], link: e.target.value };
                    setContact({ ...contact, channels: next });
                  }}
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setContact({
                      ...contact,
                      channels: contact.channels.filter((_, i) => i !== idx),
                    })
                  }
                  className="px-2.5 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Operational Availability
          </h3>
          <button
            type="button"
            onClick={() =>
              setContact({
                ...contact,
                availabilityItems: [
                  ...contact.availabilityItems,
                  { text: 'Status ketersediaan baru', color: 'emerald' },
                ],
              })
            }
            className="text-xs font-bold text-purple-400 hover:text-purple-300"
          >
            + Tambah Item
          </button>
        </div>
        <div className="space-y-2.5">
          {contact.availabilityItems.map((item, idx) => (
            <div key={idx} className="flex gap-2">
              <select
                value={item.color}
                onChange={(e) => {
                  const next = [...contact.availabilityItems];
                  next[idx] = { ...next[idx], color: e.target.value as AvailabilityItem['color'] };
                  setContact({ ...contact, availabilityItems: next });
                }}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              >
                <option value="emerald">Hijau (Emerald)</option>
                <option value="purple">Ungu (Purple)</option>
                <option value="amber">Kuning (Amber)</option>
                <option value="rose">Merah (Rose)</option>
              </select>
              <input
                type="text"
                value={item.text}
                onChange={(e) => {
                  const next = [...contact.availabilityItems];
                  next[idx] = { ...next[idx], text: e.target.value };
                  setContact({ ...contact, availabilityItems: next });
                }}
                className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setContact({
                    ...contact,
                    availabilityItems: contact.availabilityItems.filter((_, i) => i !== idx),
                  })
                }
                className="px-2.5 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-bold"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Footer & Social Links
          </h3>
          <button
            type="button"
            onClick={() =>
              setFooter({
                ...footer,
                socialLinks: [
                  ...footer.socialLinks,
                  { label: 'Sosial Media', url: 'https://', iconKey: 'globe' },
                ],
              })
            }
            className="text-xs font-bold text-purple-400 hover:text-purple-300"
          >
            + Tambah Link
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Brand Name</label>
            <input
              type="text"
              value={footer.brandName}
              onChange={(e) => setFooter({ ...footer, brandName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Footnote</label>
            <input
              type="text"
              value={footer.footnote}
              onChange={(e) => setFooter({ ...footer, footnote: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Deskripsi Brand</label>
          <textarea
            rows={2}
            value={footer.description}
            onChange={(e) => setFooter({ ...footer, description: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm"
          />
        </div>

        <div className="space-y-2.5">
          {footer.socialLinks.map((sl, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={sl.iconKey}
                onChange={(e) => {
                  const next = [...footer.socialLinks];
                  next[idx] = { ...next[idx], iconKey: e.target.value as ContactIconKey };
                  setFooter({ ...footer, socialLinks: next });
                }}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              >
                {ICON_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Label"
                value={sl.label}
                onChange={(e) => {
                  const next = [...footer.socialLinks];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setFooter({ ...footer, socialLinks: next });
                }}
                className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="URL"
                  value={sl.url}
                  onChange={(e) => {
                    const next = [...footer.socialLinks];
                    next[idx] = { ...next[idx], url: e.target.value };
                    setFooter({ ...footer, socialLinks: next });
                  }}
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setFooter({
                      ...footer,
                      socialLinks: footer.socialLinks.filter((_, i) => i !== idx),
                    })
                  }
                  className="px-2.5 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
