// app/api/events/[id]/route.js
import { NextResponse } from 'next/server';
import { getSemuaEvent, setSemuaEvent } from '@/lib/eventStore';

// GET /api/events/:id
export async function GET(request, { params }) {
    const { id } = await params;
    const event = getSemuaEvent().find((e) => e.id === Number(id));

    if (!event) {
        return NextResponse.json(
            { pesan: `Event dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    return NextResponse.json({ data: event }, { status: 200 });
}

// PATCH /api/events/:id
export async function PATCH(request, { params }) {
    const { id } = await params;
    const event = getSemuaEvent().find((e) => e.id === Number(id));

    if (!event) {
        return NextResponse.json(
            { pesan: `Event dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    try {
        const body = await request.json();

        if (typeof body.bukaPendaftaran === 'boolean') {
            event.bukaPendaftaran = body.bukaPendaftaran;
        }

        if (body.kuota !== undefined) {
            const kuotaBaru = Number(body.kuota);
            if (Number.isNaN(kuotaBaru) || kuotaBaru <= 0) {
                return NextResponse.json(
                    { pesan: 'Kuota harus berupa angka lebih dari 0.' },
                    { status: 400 }
                );
            }
            event.kuota = kuotaBaru;
        }

        return NextResponse.json(
            { pesan: 'Data event berhasil diperbarui.', data: event },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }
}

// DELETE /api/events/:id
export async function DELETE(request, { params }) {
    const { id } = await params;
    const daftarEvent = getSemuaEvent();
    const ada = daftarEvent.some((e) => e.id === Number(id));

    if (!ada) {
        return NextResponse.json(
            { pesan: `Event dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    setSemuaEvent(daftarEvent.filter((e) => e.id !== Number(id)));

    return NextResponse.json(
        { pesan: `Event dengan ID ${id} berhasil dihapus.` },
        { status: 200 }
    );
}