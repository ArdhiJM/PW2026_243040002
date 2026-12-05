'use client';
import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Teknologi', 'Karir', 'Kompetisi'];

export default function KatalogEventClient() {
    const [daftarEvent, setDaftarEvent] = useState([]);
    const [cari, setCari] = useState('');
    const [filterKategori, setFilterKategori] = useState('Semua');
    const [judul, setJudul] = useState('');
    const [kategori, setKategori] = useState('Teknologi');
    const [tanggal, setTanggal] = useState('');
    const [kuota, setKuota] = useState('');
    const [loading, setLoading] = useState(true);
    const [pesanError, setPesanError] = useState('');

    async function muatEvent(kata = cari, kat = filterKategori) {
        setLoading(true);
        setPesanError('');
        try {
            const params = new URLSearchParams();
            if (kata.trim()) params.set('cari', kata.trim());
            if (kat !== 'Semua') params.set('kategori', kat);

            const res = await fetch(`/api/events?${params.toString()}`);
            if (!res.ok) throw new Error('Gagal memuat daftar event.');
            const json = await res.json();
            setDaftarEvent(json.data);
        } catch (err) {
            setPesanError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        muatEvent('', 'Semua');
    }, []);

    async function handleTambah(e) {
        e.preventDefault();
        setPesanError('');

        const res = await fetch('/api/events', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, kategori, tanggal, kuota: Number(kuota) }),
        });

        const json = await res.json();
        if (!res.ok) {
            setPesanError(json.pesan || 'Gagal menambahkan event.');
            return;
        }

        setJudul('');
        setTanggal('');
        setKuota('');
        muatEvent(cari, filterKategori);
    }

    async function handleToggleStatus(ev) {
        await fetch(`/api/events/${ev.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bukaPendaftaran: !ev.bukaPendaftaran }),
        });
        muatEvent(cari, filterKategori);
    }

    async function handleHapus(id) {
        await fetch(`/api/events/${id}`, { method: 'DELETE' });
        muatEvent(cari, filterKategori);
    }

    const totalBuka = daftarEvent.filter((e) => e.bukaPendaftaran).length;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Manajemen EventKampus
                    </h1>
                    <p className="text-sm text-slate-600">
                        Kelola agenda seminar, workshop, dan lomba lewat Route Handler /api/events.
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
                        <div className="text-lg font-bold text-slate-900">{daftarEvent.length}</div>
                        <div className="text-[11px] font-semibold text-slate-500">TOTAL EVENT</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
                        <div className="text-lg font-bold text-emerald-700">{totalBuka}</div>
                        <div className="text-[11px] font-semibold text-slate-500">DIBUKA</div>
                    </div>
                </div>
            </div>

            {/* Form Tambah Event */}
            <form
                onSubmit={handleTambah}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
                <h2 className="text-sm font-bold text-slate-900">
                    Tambah Event Baru (POST /api/events)
                </h2>
                <div className="grid gap-3 md:grid-cols-5">
                    <input
                        type="text"
                        placeholder="Judul event..."
                        value={judul}
                        onChange={(e) => setJudul(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm md:col-span-2"
                    />
                    <select
                        value={kategori}
                        onChange={(e) => setKategori(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
                    >
                        <option value="Teknologi">Teknologi</option>
                        <option value="Karir">Karir</option>
                        <option value="Kompetisi">Kompetisi</option>
                    </select>
                    <input
                        type="date"
                        value={tanggal}
                        onChange={(e) => setTanggal(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
                    />
                    <input
                        type="number"
                        placeholder="Kuota"
                        value={kuota}
                        onChange={(e) => setKuota(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
                    />
                </div>
                <button
                    type="submit"
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                    + Simpan Event
                </button>
            </form>

            {/* Pencarian & Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-1 gap-2">
                    <input
                        type="text"
                        placeholder="Cari judul event..."
                        value={cari}
                        onChange={(e) => setCari(e.target.value)}
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <button
                        onClick={() => muatEvent(cari, filterKategori)}
                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                        Cari
                    </button>
                </div>
                <div className="flex gap-1.5">
                    {KATEGORI_LIST.map((kat) => (
                        <button
                            key={kat}
                            onClick={() => {
                                setFilterKategori(kat);
                                muatEvent(cari, kat);
                            }}
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${filterKategori === kat
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-white text-slate-700 border-slate-300'
                                }`}
                        >
                            {kat}
                        </button>
                    ))}
                </div>
            </div>

            {pesanError && (
                <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {pesanError}
                </p>
            )}

            {/* Daftar Event */}
            {loading ? (
                <p className="text-sm text-slate-500">Memuat daftar event...</p>
            ) : daftarEvent.length === 0 ? (
                <p className="text-sm text-slate-500">Tidak ada event yang cocok.</p>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {daftarEvent.map((ev) => (
                        <div
                            key={ev.id}
                            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3"
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase text-slate-500">
                                        {ev.kategori}
                                    </span>
                                    <span
                                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ev.bukaPendaftaran
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : 'bg-rose-100 text-rose-800'
                                            }`}
                                    >
                                        {ev.bukaPendaftaran ? 'Pendaftaran Buka' : 'Ditutup'}
                                    </span>
                                </div>
                                <h3 className="mt-1 text-base font-bold text-slate-900">
                                    {ev.judul}
                                </h3>
                                <p className="mt-1 text-xs text-slate-600">
                                    Tanggal: {ev.tanggal} | Kuota: {ev.kuota} peserta
                                </p>
                            </div>
                            <div className="flex gap-2 border-t border-slate-100 pt-3">
                                <button
                                    onClick={() => handleToggleStatus(ev)}
                                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                                >
                                    {ev.bukaPendaftaran ? 'Tutup Pendaftaran' : 'Buka Pendaftaran'}
                                </button>
                                <button
                                    onClick={() => handleHapus(ev.id)}
                                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}