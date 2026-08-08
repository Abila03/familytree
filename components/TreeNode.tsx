import React from 'react';
import { FamilyMember } from '../types/family';
import { MemberCard } from './MemberCard';
import { Heart } from 'lucide-react';

interface TreeNodeProps {
  member: FamilyMember;
  onSelectMember: (member: FamilyMember) => void;
  selectedId?: string;
}

export const TreeNode: React.FC<TreeNodeProps> = ({ member, onSelectMember, selectedId }) => {
  const hasChildren = member.children && member.children.length > 0;

  return (
    <div className="flex flex-col items-center">
      {/* Node Utama: Anggota & Pasangan */}
      <div className="flex items-center gap-4 relative z-10">
        {/* Kartu Utama */}
        <MemberCard member={member} onSelectMember={onSelectMember} selectedId={selectedId} />

        {/* Pasangan (jika ada) */}
        {member.spouse && (
          <>
            <div className="flex flex-col items-center justify-center text-rose-500">
              <Heart className="w-5 h-5 fill-rose-500 animate-pulse" />
              <span className="h-0.5 w-6 bg-rose-300"></span>
            </div>
            <MemberCard member={member.spouse} onSelectMember={onSelectMember} selectedId={selectedId} />
          </>
        )}
      </div>

      {/* Garis Penghubung ke Anak-anak */}
      {hasChildren && (
        <div className="flex flex-col items-center w-full">
          {/* Garis Vertikal Turun dari Orang Tua */}
          <div className="w-0.5 h-8 bg-indigo-300"></div>

          {/* Kontainer Anak-anak */}
          <div className="relative flex justify-center pt-8">
            {/* Garis Horizontal Atas yang Menghubungkan Semua Anak */}
            {member.children!.length > 1 && (
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-indigo-300 mx-auto w-[calc(100%-16rem)]"></div>
            )}

            <div className="flex gap-12">
              {member.children!.map((child) => (
                <div key={child.id} className="relative flex flex-col items-center">
                  {/* Garis Vertikal Masuk ke Masing-masing Anak */}
                  <div className="absolute -top-8 w-0.5 h-8 bg-indigo-300"></div>
                  <TreeNode member={child} onSelectMember={onSelectMember} selectedId={selectedId} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
