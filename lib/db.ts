import { createClient } from '@supabase/supabase-js';
import { FamilyMember } from '../types/family';
import { initialFamilyData } from '../data/mockFamily';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Mengambil data silsilah keluarga dari Supabase
 */
export async function getFamilyData(): Promise<FamilyMember> {
  try {
    const { data, error } = await supabase
      .from('family_tree')
      .select('data')
      .eq('id', 'main_tree')
      .single();

    if (error || !data) {
      console.log('Data di Supabase belum ada, menggunakan data awal (mock).');
      // Jika data di database belum ada, kita inisialisasi simpan data mock pertama kali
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