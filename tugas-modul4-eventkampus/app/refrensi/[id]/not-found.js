import Link from 'next/link';

export default function ReferensiNotFound() {
    return (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
            <h2 className="text-lg font-bold text-amber-900">404 — Artikel Tidak Ditemukan</h2>
            <Link
                href="/referensi"
                className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
                Kembali ke Daftar Referensi
            </Link>
        </div>
    );
}