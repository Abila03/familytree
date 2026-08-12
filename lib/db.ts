import { createClient } from '@supabase/supabase-js';
import { FamilyMember } from '../types/family';
import { initialFamilyData } from '../data/mockFamily';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://rwslmvzkifngjhsoqpgw.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3c2xtdnpraWZuZ2poc29xcGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYxOTUzOTksImV4cCI6MjEwMTc3MTM5OX0.h5zqniI9YEzK8rhE2opVTfvnQs5XyZzmI4nmuhhc11o';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Mengambil data silsilah keluarga dari Supabase
 */
export async function getFamilyData(): Promise<FamilyMember> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('https://rwslmvzkifngjhsoqpgw.supabase.co')) {
    return initialFamilyData;
  }

  try {
    const { data, error } = await supabase
      .from('family_tree')
      .select('data')
      .eq('id', 'main_tree')
      .single();

    if (error || !data) {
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
 * Menyimpan / Memperbarui seluruh pohon silsilah ke Supabase
 */
export async function saveFamilyData(updatedData: FamilyMember): Promise<FamilyMember> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL tidak terkonfigurasi.');
  }

  const { error } = await supabase
    .from('family_tree')
    .upsert({
      id: 'main_tree',
      data: updatedData,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    console.error('Error saat menyimpan ke Supabase:', error);
    throw new Error(error.message);
  }

  return updatedData;
}
