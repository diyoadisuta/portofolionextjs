'use client';

import { useState } from 'react';
import { GalleryItem } from '@/lib/cms-types';
import {
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  uploadToPortoBucket,
} from '@/lib/cms';

const GALLERY_CATEGORIES = ['Packaging', 'Label & Etiket', 'Marketing', 'Branding'];

interface GalleryEditorProps {
  items: GalleryItem[];
  hasDbGallery: boolean;
  onChanged: () => Promise<void>;
  notify: (msg: string, type?: 'success' | 'error') => void;
}

export default function GalleryEditor({
  items,
  hasDbGallery,
  onChanged,
  notify,
}: GalleryEditorProps) {
  const [filterCat, setFilterCat] = useState('All');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Packaging');
  const [newFile, setNewFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const filtered =
    filterCat === 'All' ? items : items.filter((i) => i.category === filterCat);

  const handleUploadAndCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFile) {
      notify('Pilih file gambar terlebih dahulu.', 'error');
      return;
    }
    const title = newName.trim() || newFile.name.replace(/\.[^/.]+$/, '');
    try {
      setUploading(true);
      const { publicUrl, storagePath } = await uploadToPortoBucket(newFile, 'Portofolio');
      await createGalleryItem({
        name: title,
        image_url: publicUrl,
        storage_path: storagePath,
        category: newCategory,
        sort_order: 0,
      });
      setNewName('');
      setNewFile(null);
      await onChanged();
      notify(`Karya "${title}" berhasil diupload dan ditambahkan ke galeri!`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal upload karya', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      setSavingEdit(true);
      await updateGalleryItem(editing.id, {
        name: editing.name,
        category: editing.category,
        sort_order: editing.sort_order,
      });
      setEditing(null);
      await onChanged();
      notify('Karya galeri berhasil diperbarui!');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memperbarui karya', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!confirm(`Hapus "${item.name}" dari Design Gallery?`)) return;
    try {
      await deleteGalleryItem(item.id, item.storage_path, false);
      await onChanged();
      notify(`"${item.name}" berhasil dihapus.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menghapus karya', 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Design Gallery Manager</h2>
        <p className="text-sm text-slate-400">
          Upload karya desain baru langsung ke Supabase Storage (`PortoBucket/Portofolio`), edit judul/kategori, atau hapus item.
        </p>
      </div>

      {!hasDbGallery && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
          Tabel <code>gallery_items</code> di Supabase masih kosong — saat ini menampilkan 29 item bawaan. Jalankan tombol{' '}
          <strong>Seed Default Content</strong> di tab <strong>Overview</strong> agar semua item bawaan masuk ke database dan bisa diedit/dihapus.
        </div>
      )}

      {/* Upload Form */}
      <form
        onSubmit={handleUploadAndCreate}
        className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4"
      >
        <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
          + Upload Karya Desain Baru
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Judul Karya
            </label>
            <input
              type="text"
              placeholder="Misal: Box Parfum Custom"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Kategori
            </label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              File Gambar (WebP / PNG / JPG)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setNewFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-300 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-purple-300 hover:file:bg-slate-700"
            />
          </div>
          <button
            type="submit"
            disabled={uploading || !newFile}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 disabled:opacity-50"
          >
            {uploading ? 'Mengupload...' : 'Upload & Simpan'}
          </button>
        </div>
      </form>

      {/* Filter & Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {['All', ...GALLERY_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border ${
                filterCat === cat
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-slate-900/60 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const isDefault = item.id.startsWith('default-');
            return (
              <div
                key={item.id}
                className="glass-panel rounded-2xl overflow-hidden border border-white/10 flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-950 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-slate-950/80 border border-white/10 text-[10px] font-bold uppercase text-purple-300">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-white text-sm">{item.name}</h4>
                    <span className="text-[11px] text-slate-500">Order: {item.sort_order}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={isDefault}
                      onClick={() => setEditing(item)}
                      className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white disabled:opacity-40"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={isDefault}
                      onClick={() => handleDelete(item)}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-xs font-bold text-rose-400 disabled:opacity-40"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-white">Edit Karya Desain</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Judul</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Kategori</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              >
                {GALLERY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Urutan Tampil (angka kecil tampil lebih dulu)
              </label>
              <input
                type="number"
                value={editing.sort_order}
                onChange={(e) =>
                  setEditing({ ...editing, sort_order: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold disabled:opacity-50"
              >
                {savingEdit ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
