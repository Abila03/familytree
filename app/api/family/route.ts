import { NextResponse } from 'next/server';
import { getFamilyData, saveFamilyData } from '../../../lib/db';

export async function GET() {
  try {
    const data = await getFamilyData();
    
    // Pastikan data tidak null/undefined sebelum di-return
    if (!data) {
      return NextResponse.json({ message: 'Data tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error('API GET Error:', error);
    return NextResponse.json(
      { message: 'Gagal mengambil data', error: error?.message || String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const updatedData = await saveFamilyData(body);
    return NextResponse.json(
      { message: 'Data berhasil disimpan', data: updatedData },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('API POST Error:', error);
    return NextResponse.json(
      { message: 'Gagal menyimpan data', error: error?.message || String(error) },
      { status: 400 }
    );
  }
}