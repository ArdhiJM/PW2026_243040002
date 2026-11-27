import Link from 'next/link';

export default function TentangPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Tentang DirektoriUKM</h1>
                <p className="mt-2 text-slate-600">
                    DirektoriUKM merupakan sistem informasi terpusat bagi mahasiswa untuk mengenal profil,
                    jadwal latihan, dan status penerimaan anggota baru setiap Unit Kegiatan Mahasiswa.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">Syarat Keanggotaan</h2>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-600">
                        <li>Mahasiswa aktif program sarjana atau diploma.</li>
                        <li>Memiliki Kartu Tanda Mahasiswa (KTM) yang berlaku.</li>
                        <li>Berkomitmen mengikuti jadwal latihan rutin dan kegiatan organisasi.</li>
                    </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-semibold text-slate-900">Sekretariat Kemahasiswaan</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Gedung Student Center Lantai 1, Kampus Teknik Universitas Pasundan,
                        Jl. Dr. Setiabudi No. 193, Bandung.
                    </p>
                </div>
            </div>

            <Link
                href="/ukm"
                className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
                Lihat Daftar UKM
            </Link>
        </div>
    );
}