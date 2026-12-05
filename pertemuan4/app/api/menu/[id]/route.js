// app/api/menu/[id]/route.js (bagian PATCH)
export async function PATCH(request, { params }) {
    const { id } = await params; // Wajib await params di Next.js 16
    const menu = getSemuaMenu().find((m) => m.id === Number(id));

    if (!menu) {
        return NextResponse.json(
            { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    try {
        const body = await request.json();

        if (typeof body.tersedia === 'boolean') {
            menu.tersedia = body.tersedia;
        }

        if (body.harga !== undefined) {
            const hargaBaru = Number(body.harga);
            if (Number.isNaN(hargaBaru) || hargaBaru <= 0) {
                return NextResponse.json(
                    { pesan: 'Harga baru harus berupa angka lebih dari 0.' },
                    { status: 400 }
                );
            }
            menu.harga = hargaBaru;
        }

        return NextResponse.json(
            { pesan: 'Data menu berhasil diperbarui.', data: menu },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }
}