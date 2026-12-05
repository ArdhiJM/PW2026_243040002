import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'EventKampus — Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 text-slate-800">
        <nav className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-indigo-700">
              <span className="inline-block h-3 w-3 rounded-full bg-indigo-600"></span>
              EventKampus
            </Link>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link
                href="/"
                className="rounded-lg px-3 py-2 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                Daftar Event
              </Link>
              <Link
                href="/referensi"
                className="rounded-lg px-3 py-2 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                Referensi Artikel
              </Link>
              <Link
                href="/api/events"
                target="_blank"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                JSON API
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}