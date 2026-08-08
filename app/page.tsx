'use client';

import React, { useState, useEffect } from 'react';
import { FamilyMember } from '../types/family';
import { TreeNode } from '../components/TreeNode';
import { MemberDetailModal } from '../components/MemberDetailModal';
import { MemberFormModal } from '../components/MemberFormModal';
import { Network, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';
import './globals.css'; // Pastikan CSS utama/Tailwind di-import di sini


export default function HomePage() {
  const [familyData, setFamilyData] = useState<FamilyMember | null>(null);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  // State Modal Form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [targetParentId, setTargetParentId] = useState<string | undefined>(undefined);
  const [isAddingSpouse, setIsAddingSpouse] = useState<boolean>(false);
  const [isAddingParent, setIsAddingParent] = useState<boolean>(false);

  useEffect(() => {
  fetch('/api/family')
    .then(async (res) => {
      // Cek apakah HTTP Status bukan 200 OK
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Server Error (${res.status}): ${errorText || 'Respon kosong'}`);
      }
      return res.json();
    })
    .then((data) => {
      setFamilyData(data);
    })
    .catch((err) => {
      console.error('Error fetching data:', err);
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  const handleSaveMember = async (
    data: Partial<FamilyMember>,
    parentId?: string,
    isSpouse?: boolean
  ) => {
    // Proses simpan data (nanti terhubung penuh ke API)
    console.log('Saving member:', data, parentId, isSpouse);
    setIsFormOpen(false);
  };

  const handleDelete = (id: string) => {
    console.log('Deleting member:', id);
    setSelectedMember(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-600">
        Memuat Silsilah Keluarga...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-xl text-white">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Silsilah Keluarga (Family Tree)</h1>
            <p className="text-xs text-slate-500">Visualisasi & Kelola Pohon Keluarga</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button onClick={() => setZoomLevel((p) => Math.max(p - 0.1, 0.5))} className="p-2 hover:bg-white rounded-lg">
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold px-2">{Math.round(zoomLevel * 100)}%</span>
          <button onClick={() => setZoomLevel((p) => Math.min(p + 0.1, 1.5))} className="p-2 hover:bg-white rounded-lg">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={() => setZoomLevel(1)} className="p-2 hover:bg-white rounded-lg border-l border-slate-200 ml-1">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-12 relative flex justify-center items-start">
        <div className="transition-transform duration-200 origin-top flex justify-center py-6 min-w-max" style={{ transform: `scale(${zoomLevel})` }}>
          {familyData && (
            <TreeNode
              member={familyData}
              onSelectMember={(m) => setSelectedMember(m)}
              selectedId={selectedMember?.id}
            />
          )}
        </div>
      </main>

      {/* Modal Detail */}
      <MemberDetailModal
        member={selectedMember}
        isRoot={selectedMember?.id === familyData?.id}
        onClose={() => setSelectedMember(null)}
        onEdit={(m) => {
          setEditingMember(m);
          setTargetParentId(undefined);
          setIsAddingSpouse(false);
          setIsAddingParent(false);
          setIsFormOpen(true);
        }}
        onDelete={handleDelete}
        onAddChild={(parentId) => {
          setEditingMember(null);
          setTargetParentId(parentId);
          setIsAddingSpouse(false);
          setIsAddingParent(false);
          setIsFormOpen(true);
        }}
        onAddSpouse={(memberId) => {
          setEditingMember(null);
          setTargetParentId(memberId);
          setIsAddingSpouse(true);
          setIsAddingParent(false);
          setIsFormOpen(true);
        }}
        onAddParent={(rootId) => {
          setEditingMember(null);
          setTargetParentId(rootId);
          setIsAddingSpouse(false);
          setIsAddingParent(true);
          setIsFormOpen(true);
        }}
      />

      {/* Modal Form Tambah/Edit */}
      <MemberFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSaveMember}
        initialData={editingMember}
        parentId={targetParentId}
        isSpouse={isAddingSpouse}
      />
    </div>
  );
}