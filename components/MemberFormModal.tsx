import React, { useState, useEffect } from 'react';
import { FamilyMember, Gender } from '../types/family';
import { X } from 'lucide-react';

interface MemberFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<FamilyMember>, parentId?: string, isSpouse?: boolean) => void;
  initialData?: FamilyMember | null;
  parentId?: string;
  isSpouse?: boolean;
}

export const MemberFormModal: React.FC<MemberFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  parentId,
  isSpouse,
}) => {
  const [name, setName] = useState('');
  const [relationTitle, setRelationTitle] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [birthDate, setBirthDate] = useState('');
  const [deathDate, setDeathDate] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setRelationTitle(initialData.relationTitle || '');
      setGender(initialData.gender || 'male');
      setBirthDate(initialData.birthDate || '');
      setDeathDate(initialData.deathDate || '');
      setAvatarUrl(initialData.avatarUrl || '');
      setBio(initialData.bio || '');
    } else {
      setName('');
      setRelationTitle(isSpouse ? 'Pasangan' : 'Anak');
      setGender('male');
      setBirthDate('');
      setDeathDate('');
      setAvatarUrl('');
      setBio('');
    }
  }, [initialData, isOpen, isSpouse]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(
      {
        name,
        relationTitle,
        gender,
        birthDate,
        deathDate,
        avatarUrl,
        bio,
      },
      parentId,
      isSpouse
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-slate-800 mb-4">
          {initialData
            ? 'Edit Data Anggota'
            : isSpouse
            ? 'Tambah Pasangan'
            : 'Tambah Anggota Keluarga'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Lengkap *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="Contoh: Budi Santoso"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Sapaan / Hubungan</label>
              <input
                type="text"
                value={relationTitle}
                onChange={(e) => setRelationTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                placeholder="Contoh: Ayah / Anak"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Jenis Kelamin</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-white"
              >
                <option value="male">Laki-laki</option>
                <option value="female">Perempuan</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tanggal Lahir</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tanggal Wafat (Opsional)</label>
              <input
                type="date"
                value={deathDate}
                onChange={(e) => setDeathDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">URL Foto Profil</label>
            <input
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Biografi / Catatan</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="Catatan singkat tentang anggota keluarga ini..."
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              className="w-1/2 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm shadow-md"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};