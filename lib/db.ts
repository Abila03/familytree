import { createClient } from '@supabase/supabase-js';
import { FamilyMember } from '../types/family';
import { initialFamilyData } from '../data/mockFamily';

// Gunakan URL valid sebagai fallback agar SDK Supabase tidak crash saat build
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xyz.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.dummy';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Mengambil data silsilah keluarga dari Supabase
 */
export async function getFamilyData(): Promise<FamilyMember> {
  // Jika env belum diset dengan benar
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('xyz.supabase.co')) {
    console.warn('NEXT_PUBLIC_SUPABASE_URL belum terkonfigurasi, menggunakan mock data.');
    return initialFamilyData;
  }

  try {
    const { data, error } = await supabase
      .from('family_tree')
      .select('data')
      .eq('id', 'main_tree')
      .single();

    if (error || !data) {
      console.log('Data di Supabase belum ada, mengunggah data mock pertama kali...');
      await saveFamilyData(initialFamilyData);
      return initialFamilyData;
    }

    return data.data as FamilyMember;
  } catch (err) {
    console.error('Error fetching from Supabase:', err);
    return initialFamilyData;
  }
}

/**
 * Menyimpan / Update seluruh pohon keluarga ke Supabase
 */
export async function saveFamilyData(updatedData: FamilyMember): Promise<FamilyMember> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL tidak terkonfigurasi.');
  }

  try {
    const { error } = await supabase
      .from('family_tree')
      .upsert({
        id: 'main_tree',
        data: updatedData,
        updated_at: new Date().toISOString(),
      });

    if (error) {
      console.error('Gagal menyimpan ke Supabase:', error);
      throw error;
    }

    return updatedData;
  } catch (err) {
    console.error('Error saving to Supabase:', err);
    throw err;
  }
}