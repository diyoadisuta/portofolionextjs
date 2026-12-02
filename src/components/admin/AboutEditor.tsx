'use client';

import { useState } from 'react';
import { AboutContent, SkillItem, TimelineItem } from '@/lib/cms-types';
import { saveSiteSetting } from '@/lib/cms';

interface AboutEditorProps {
  initialData: AboutContent;
  onSaved: (data: AboutContent) => void;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

export default function AboutEditor({ initialData, onSaved, notify }: AboutEditorProps) {
  const [form, setForm] = useState<AboutContent>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await saveSiteSetting('about', form);
      onSaved(form);
      notify('Konten About, Skills & Timeline berhasil disimpan!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan About', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateSkill = (
    group: 'creativeSkills' | 'technicalSkills',
    idx: number,
    patch: Partial<SkillItem>
  ) => {
    const next = [...form[group]];
    next[idx] = { ...next[idx], ...patch };
    setForm({ ...form, [group]: next });
  };

  const addSkill = (group: 'creativeSkills' | 'technicalSkills') => {
    setForm({ ...form, [group]: [...form[group], { name: 'Skill Baru', level: 85 }] });
  };

  const removeSkill = (group: 'creativeSkills' | 'technicalSkills', idx: number) => {
    setForm({ ...form, [group]: form[group].filter((_, i) => i !== idx) });
  };

  const updateTimeline = (idx: number, patch: Partial<TimelineItem>) => {
    const next = [...form.timelineItems];
    next[idx] = { ...next[idx], ...patch };
    setForm({ ...form, timelineItems: next });
  };

  const addTimeline = () => {
    setForm({
      ...form,
      timelineItems: [
        {
          type: 'experience',
          year: '2026 - Present',
          title: 'Posisi / Pendidikan Baru',
          place: 'Nama Perusahaan / Kampus',
          description: '',
        },
        ...form.timelineItems,
      ],
    });
  };

  const removeTimeline = (idx: number) => {
    setForm({
      ...form,
      timelineItems: form.timelineItems.filter((_, i) => i !== idx),
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">About, Skills & Timeline</h2>
          <p className="text-sm text-slate-400">Kelola biografi, persentase keahlian, dan riwayat pengalaman/pendidikan.</p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
        >
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      {/* Bio */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">Header & Biografi</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <label className="block text-xs font-semibold text-slate-400 mb-1">Judul Bio</label>
            <input
              type="text"
              value={form.bioTitle}
              onChange={(e) => setForm({ ...form, bioTitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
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
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-400">Paragraf Bio</label>
            <button
              type="button"
              onClick={() => setForm({ ...form, bioParagraphs: [...form.bioParagraphs, ''] })}
              className="text-xs font-bold text-purple-400 hover:text-purple-300"
            >
              + Tambah Paragraf
            </button>
          </div>
          {form.bioParagraphs.map((p, idx) => (
            <div key={idx} className="flex gap-2">
              <textarea
                rows={3}
                value={p}
                onChange={(e) => {
                  const next = [...form.bioParagraphs];
                  next[idx] = e.target.value;
                  setForm({ ...form, bioParagraphs: next });
                }}
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    bioParagraphs: form.bioParagraphs.filter((_, i) => i !== idx),
                  })
                }
                className="px-3 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-bold"
                title="Hapus paragraf"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(
          [
            { key: 'creativeSkills', label: '🎨 Creative Specialties' },
            { key: 'technicalSkills', label: '🖨️ Technical & Prepress' },
          ] as const
        ).map(({ key, label }) => (
          <div key={key} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">{label}</h3>
              <button
                type="button"
                onClick={() => addSkill(key)}
                className="text-xs font-bold text-purple-400 hover:text-purple-300"
              >
                + Tambah Skill
              </button>
            </div>
            <div className="space-y-3">
              {form[key].map((skill, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => updateSkill(key, idx, { name: e.target.value })}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeSkill(key, idx)}
                      className="px-2.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={skill.level}
                      onChange={(e) => updateSkill(key, idx, { level: Number(e.target.value) })}
                      className="flex-1 accent-purple-500"
                    />
                    <span className="text-xs font-mono font-bold text-purple-300 w-10 text-right">
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
            Education & Experience Timeline
          </h3>
          <button
            type="button"
            onClick={addTimeline}
            className="px-3.5 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold hover:bg-purple-500/30"
          >
            + Tambah Milestone
          </button>
        </div>

        <div className="space-y-4">
          {form.timelineItems.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <select
                  value={item.type}
                  onChange={(e) =>
                    updateTimeline(idx, {
                      type: e.target.value as 'experience' | 'education',
                    })
                  }
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs font-bold focus:border-purple-500 focus:outline-none"
                >
                  <option value="experience">Experience</option>
                  <option value="education">Education</option>
                </select>
                <input
                  type="text"
                  placeholder="Tahun (misal: Jan 2026 - Present)"
                  value={item.year}
                  onChange={(e) => updateTimeline(idx, { year: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:border-purple-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Posisi / Jurusan"
                  value={item.title}
                  onChange={(e) => updateTimeline(idx, { title: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:border-purple-500 focus:outline-none"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Perusahaan / Institusi"
                    value={item.place}
                    onChange={(e) => updateTimeline(idx, { place: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs focus:border-purple-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeTimeline(idx)}
                    className="px-2.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-bold"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Deskripsi"
                value={item.description}
                onChange={(e) => updateTimeline(idx, { description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-xs focus:border-purple-500 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
