import React from 'react';
import { FamilyMember } from '../types/family';
import { X, Calendar, User, Info, Heart, Edit, Trash2, Plus, ArrowUp } from 'lucide-react';

interface MemberDetailModalProps {
  member: FamilyMember | null;
  isRoot: boolean; // Menandai apakah anggota yang dipilih adalah root paling atas
  onClose: () => void;
  onEdit: (member: FamilyMember) => void;
  onDelete: (id: string) => void;
  onAddChild: (parentId: string) => void;
  onAddSpouse: (memberId: string) => void;
  onAddParent: (currentRootId: string) => void; // Callback tambah orang tua
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({
  member,
  isRoot,
  onClose,
  onEdit,
  onDelete,
  onAddChild,
  onAddSpouse,
  onAddParent,
}) => {
  if (!member) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            {member.avatarUrl ? (
              <img
                src={member.avatarUrl}
                alt={member.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-indigo-100 shadow-md"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 border-4 border-indigo-100 shadow-md">
                <User className="w-14 h-14" />
              </div>
            )}
          </div>

          <h2 className="text-2xl font-bold text-slate-800">{member.name}</h2>
          {member.relationTitle && (
            <span className="mt-1 bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full font-semibold">
              {member.relationTitle}
            </span>
          )}

          {/* OPSI AKSI TAMBAH LELUHUR & KELUARGA */}
          <div className="flex flex-wrap gap-2 justify-center my-4">
            <button
              onClick={() => onAddParent(member.id)}
              className="flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-100 px-3 py-1.5 rounded-lg hover:bg-purple-200"
            >
              <ArrowUp className="w-3.5 h-3.5" /> Orang Tua
            </button>            
            <button
              onClick={() => onEdit(member)}
              className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100"
            >
              <Edit className="w-3.5 h-3.5" /> Edit
            </button>

            {!member.spouse && (
              <button
                onClick={() => onAddSpouse(member.id)}
                className="flex items-center gap-1 text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100"
              >
                <Plus className="w-3.5 h-3.5" /> Pasangan
              </button>
            )}

            <button
              onClick={() => onAddChild(member.id)}
              className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
            >
              <Plus className="w-3.5 h-3.5" /> Anak
            </button>

            <button
              onClick={() => {
                if (confirm(`Yakin ingin menghapus ${member.name}?`)) {
                  onDelete(member.id);
                  onClose();
                }
              }}
              className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100"
            >
              <Trash2 className="w-3.5 h-3.5" /> Hapus
            </button>
          </div>

          <div className="w-full space-y-3 text-left border-t pt-4 border-slate-100">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <User className="w-4 h-4 text-indigo-500" />
              <span>Jenis Kelamin: <strong>{member.gender === 'male' ? 'Laki-Laki' : 'Perempuan'}</strong></span>
            </div>

            {member.birthDate && (
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Calendar className="w-4 h-4 text-indigo-500" />
                <span>
                  Lahir: <strong>{member.birthDate}</strong>
                  {member.deathDate && ` | Wafat: ${member.deathDate}`}
                </span>
              </div>
            )}

            {member.spouse && (
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Pasangan: <strong>{member.spouse.name}</strong></span>
              </div>
            )}

            {member.bio && (
              <div className="flex items-start gap-3 text-sm text-slate-600 mt-2">
                <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-slate-700 mb-0.5">Biografi:</span>
                  <p className="text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">{member.bio}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};