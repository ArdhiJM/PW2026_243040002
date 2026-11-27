'use client';

import { useState } from 'react';

export default function TombolMinat({ namaUKM, statusRekrutmen }) {
    const [terdaftar, setTerdaftar] = useState(false);
    const [jumlahPeminat, setJumlahPeminat] = useState(24);

    const ditutup = statusRekrutmen !== 'Dibuka';

    function handleToggle() {
        if (ditutup) return;
        if (terdaftar) {
            setTerdaftar(false);
            setJumlahPeminat((prev) => prev - 1);
        } else {
            setTerdaftar(true);
            setJumlahPeminat((prev) => prev + 1);
        }
    }

    return (
        <div className="flex flex-wrap items-center gap-4">
            <button
                type="button"
                disabled={ditutup}
                onClick={handleToggle}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${ditutup
                        ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                        : terdaftar
                            ? 'cursor-pointer bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'cursor-pointer bg-slate-900 text-white hover:bg-slate-800'
                    }`}
            >
                {ditutup
                    ? 'Pendaftaran Sedang Ditutup'
                    : terdaftar
                        ? '✓ Terdaftar Sebagai Calon Anggota'
                        : '+ Daftar Minat Bergabung'}
            </button>

            <span className="text-sm text-slate-600">
                {jumlahPeminat} mahasiswa berminat bergabung ke <strong>{namaUKM}</strong>
            </span>
        </div>
    );
}