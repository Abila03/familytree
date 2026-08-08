import type { Metadata } from 'next';
import './globals.css'; // Pastikan CSS utama/Tailwind di-import di sini

export const metadata: Metadata = {
  title: 'Silsilah Keluarga (Family Tree)',
  description: 'Aplikasi Visualisasi dan Kelola Pohon Keluarga',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased text-slate-800 bg-slate-50">
        {children}
      </body>
    </html>
  );
}