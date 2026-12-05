// app/api/events/route.js
import { NextResponse } from 'next/server';
import { getSemuaEvent } from '@/lib/eventStore';

// GET /api/events, /api/events?cari=workshop, atau /api/events?kategori=Teknologi
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
    const kategori = (searchParams.get('kategori') || '').trim();

    let hasil = getSemuaEvent();

    if (kataKunci) {
        hasil = hasil.filter((e) => e.judul.toLowerCase().includes(kataKunci));
    }

    if (kategori && kategori !== 'Semua') {
        hasil = hasil.filter(
            (e) => e.kategori.toLowerCase() === kategori.toLowerCase()
        );
    }

    return NextResponse.json(
        { total: hasil.length, data: hasil },
        { status: 200 }
    );
}

// POST /api/events
export async function POST(request) {
    try {
        const body = await request.json();
        const judul = (body.judul || '').trim();
        const kategori = (body.kategori || 'Teknologi').trim();
        const tanggal = (body.tanggal || '').trim();
        const kuota = Number(body.kuota);

        if (!judul || !tanggal || Number.isNaN(kuota) || kuota <= 0) {
            return NextResponse.json(
                { pesan: 'Judul event, tanggal, dan kuota lebih dari 0 wajib diisi.' },
                { status: 400 }
            );
        }

        const daftarEvent = getSemuaEvent();
        const idBaru =
            daftarEvent.length > 0
                ? Math.max(...daftarEvent.map((e) => e.id)) + 1
                : 1;

        const eventBaru = {
            id: idBaru,
            judul,
            kategori,
            tanggal,
            kuota,
            bukaPendaftaran: true,
        };

        daftarEvent.push(eventBaru);

        return NextResponse.json(
            { pesan: 'Event berhasil ditambahkan.', data: eventBaru },
            { status: 201 }
        );
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }
}