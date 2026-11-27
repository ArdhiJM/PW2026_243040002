import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUKM } from '@/data/ukm';
import TombolMinat from '@/components/TombolMinat';

export function generateStaticParams() {
    return daftarUKM.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUKMPage({ params }) {
    const { id } = await params;
    const ukm = daftarUKM.find((item) => item.id === id);

    if (!ukm) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <Link
                href="/ukm"
                className="inline-block text-sm font-medium text-slate-700 hover:underline"
            >
                &larr; Kembali ke Direktori UKM
            </Link>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-4xl">
                        {ukm.ikon}
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                                {ukm.bidang}
                            </span>
                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${ukm.statusRekrutmen === 'Dibuka'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-rose-100 text-rose-800'
                                    }`}
                            >
                                Rekrutmen {ukm.statusRekrutmen}
                            </span>
                        </div>
                        <h1 className="mt-2 text-2xl font-bold text-slate-900">{ukm.nama}</h1>
                        <p className="mt-1 text-sm text-slate-500">
                            {ukm.singkatan} &middot; Berdiri Tahun {ukm.tahunBerdiri}
                        </p>
                    </div>
                </div>

                <p className="mt-6 leading-relaxed text-slate-700">{ukm.deskripsi}</p>

                <div className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                    <p>
                        <strong className="text-slate-800">Jadwal Kegiatan:</strong> {ukm.jadwalLatihan}
                    </p>
                    <p>
                        <strong className="text-slate-800">Dosen Pembina:</strong> {ukm.pembina}
                    </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-6">
                    <TombolMinat namaUKM={ukm.nama} statusRekrutmen={ukm.statusRekrutmen} />
                </div>
            </article>
        </div>
    );
}