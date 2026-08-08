import React from 'react';
import { FamilyMember } from '../types/family';
import { User, Heart, Calendar } from 'lucide-react';

interface MemberCardProps {
  member: FamilyMember;
  onSelectMember: (member: FamilyMember) => void;
  selectedId?: string;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, onSelectMember, selectedId }) => {
  const isSelected = member.id === selectedId;

  return (
    <div
      onClick={() => onSelectMember(member)}
      className={`relative cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl rounded-xl p-4 bg-white border-2 w-64 text-center flex flex-col items-center ${
        isSelected
          ? 'border-indigo-600 ring-2 ring-indigo-200 shadow-lg'
          : 'border-slate-200 hover:border-indigo-300 shadow-md'
      }`}
    >
      {/* Label Sapaan / Hubungan */}
      {member.relationTitle && (
        <span className="absolute -top-3 bg-indigo-600 text-white text-xs px-2.5 py-0.5 rounded-full font-medium shadow-sm">
          {member.relationTitle}
        </span>
      )}

      {/* Foto Profil / Avatar */}
      <div className="relative mt-2 mb-3">
        {member.avatarUrl ? (
          <img
            src={member.avatarUrl}
            alt={member.name}
            className={`w-20 h-20 rounded-full object-cover border-2 ${
              member.gender === 'male' ? 'border-blue-400' : 'border-pink-400'
            }`}
          />
        ) : (
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center text-slate-400 border-2 ${
              member.gender === 'male' ? 'bg-blue-50 border-blue-300' : 'bg-pink-50 border-pink-300'
            }`}
          >
            <User className="w-10 h-10" />
          </div>
        )}
        <span
          className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
            member.gender === 'male' ? 'bg-blue-500' : 'bg-pink-500'
          }`}
          title={member.gender === 'male' ? 'Laki-laki' : 'Perempuan'}
        />
      </div>

      {/* Nama & Tanggal */}
      <h3 className="font-bold text-slate-800 text-base line-clamp-1">{member.name}</h3>
      
      {member.birthDate && (
        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
          <Calendar className="w-3 h-3" />
          {member.birthDate.substring(0, 4)}
          {member.deathDate ? ` - ${member.deathDate.substring(0, 4)}` : ''}
        </p>
      )}
    </div>
  );
};
