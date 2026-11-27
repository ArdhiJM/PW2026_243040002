'use client';

import { useState } from 'react';
import Link from 'next/link';

const daftarBidang = ['Semua', 'Teknologi', 'Seni & Budaya', 'Olahraga', 'Alam & Sosial', 'Jurnalistik'];

export default function FilterUKM({ daftarUKM }) {
    const [bidangAktif, setBidangAktif] = useState('Semua');

    const ukmTersaring =
        bidangAktif === 'Semua'
            ? daftarUKM
            : daftarUKM.filter((ukm) => ukm.bidang === bidangAktif);

    return (
        <div>
            <div className="mt-5 flex flex-wrap gap-2">
                {daftarBidang.map((bidang) => {
                    const aktif = bidangAktif === bidang;
                    return (
                        <button
                            key={bidang}
                            type="button"
                            onClick={() => setBidangAktif(bidang)}
                            className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${aktif
                                    ? 'bg-slate-900 text-white'
                                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                        >
                            {bidang}
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ukmTersaring.map((ukm) => (
                    <div
                        key={ukm.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400"
                    >
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                                    {ukm.ikon}
                                </span>
                                <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${ukm.statusRekrutmen === 'Dibuka'
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : 'bg-rose-100 text-rose-800'
                                        }`}
                                >
                                    Rekrutmen {ukm.statusRekrutmen}
                                </span>
                            </div>

                            <h2 className="mt-4 text-lg font-semibold text-slate-900">{ukm.nama}</h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                {ukm.singkatan} &middot; Berdiri {ukm.tahunBerdiri}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{ukm.deskripsi}</p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                            <span className="text-xs font-medium text-slate-500">{ukm.bidang}</span>
                            <Link
                                href={`/ukm/${ukm.id}`}
                                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                            >
                                Profil UKM
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}