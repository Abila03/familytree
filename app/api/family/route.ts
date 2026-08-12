import { NextResponse } from 'next/server';
import { getFamilyData, saveFamilyData } from '../../../lib/db';

export const dynamic = 'force-dynamic';

// GET: Mengambil data silsilah
export async function GET() {
  try {
    const data = await getFamilyData();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: 'Gagal mengambil data', error: error.message }, { status: 500 });
  }
}

// POST: Menerima data baru dari Form Web & Menyimpannya ke Supabase
export async function POST(request: Request) {
  try {
    const body = await request.json(); // Menerima data pohon keluarga yang sudah diperbarui dari frontend
    
    if (!body || !body.id) {
      return NextResponse.json({ message: 'Data tidak valid' }, { status: 400 });
    }

    const savedData = await saveFamilyData(body);
    return NextResponse.json({ message: 'Berhasil disimpan', data: savedData }, { status: 200 });
  } catch (error: any) {
    console.error('API POST Error:', error);
    return NextResponse.json({ message: 'Gagal menyimpan ke Supabase', error: error.message }, { status: 500 });
  }
}