// lib/eventStore.js
const dataAwal = [
    {
        id: 1,
        judul: 'Workshop Next.js 16 & REST API',
        kategori: 'Teknologi',
        tanggal: '2026-12-15',
        kuota: 60,
        bukaPendaftaran: true,
    },
    {
        id: 2,
        judul: 'Seminar Karir Software Engineer',
        kategori: 'Karir',
        tanggal: '2026-12-20',
        kuota: 120,
        bukaPendaftaran: true,
    },
    {
        id: 3,
        judul: 'Lomba UI/UX Design Nasional',
        kategori: 'Kompetisi',
        tanggal: '2026-12-28',
        kuota: 40,
        bukaPendaftaran: false,
    },
];

if (!globalThis.daftarEventStore) {
    globalThis.daftarEventStore = [...dataAwal];
}

export function getSemuaEvent() {
    return globalThis.daftarEventStore;
}

export function setSemuaEvent(daftarBaru) {
    globalThis.daftarEventStore = daftarBaru;
}