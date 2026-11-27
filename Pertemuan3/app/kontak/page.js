// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Kontak & Layanan Pustakawan</h1>
                <p className="mt-2 text-slate-600">
                    Hubungi tim pengelola BacaKampus untuk bantuan pencarian referensi, perpanjangan
                    masa pinjam, atau usulan pengadaan buku baru.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">Jam Operasional Layanan</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
                        <li>Sabtu: 09.00 - 14.00 WIB</li>
                        <li>Minggu &amp; Hari Libur Nasional: Tutup</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        <li><strong>Nama Petugas:</strong> Rina Melati, S.I.Pust.</li>
                        <li><strong>Email:</strong> bacaperpus@if-unpas.ac.id</li>
                        <li><strong>WhatsApp Layanan:</strong> +62 812-3456-7890</li>
                        <li><strong>Lokasi Meja Sirkulasi:</strong> Lantai 1 Gedung Teknik Informatika</li>
                    </ul>
                </div>
            </div>

            <Link
                href="/buku"
                className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
                Kembali ke Katalog Buku
            </Link>
        </div>
    );
}