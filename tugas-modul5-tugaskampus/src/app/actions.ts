"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTugas(kataKunci?: string) {
    const query = (kataKunci || "").trim();

    return await prisma.tugas.findMany({
        where: query
            ? {
                OR: [
                    { judul: { contains: query, mode: "insensitive" } },
                    { mataKuliah: { contains: query, mode: "insensitive" } },
                    { deskripsi: { contains: query, mode: "insensitive" } },
                ],
            }
            : undefined,
        orderBy: [{ selesai: "asc" }, { tenggat: "asc" }],
    });
}

export async function createTugas(formData: FormData) {
    const judul = String(formData.get("judul") || "").trim();
    const mataKuliah = String(formData.get("mataKuliah") || "Umum").trim();
    const deskripsi = String(formData.get("deskripsi") || "").trim();
    const tenggatRaw = String(formData.get("tenggat") || "").trim();

    if (!judul || !deskripsi || !tenggatRaw) return;

    const tenggat = new Date(tenggatRaw);
    if (Number.isNaN(tenggat.getTime())) return;

    await prisma.tugas.create({
        data: {
            judul,
            mataKuliah: mataKuliah || "Umum",
            deskripsi,
            tenggat,
            selesai: false,
        },
    });

    revalidatePath("/");
}

export async function updateTugas(formData: FormData) {
    const id = Number(formData.get("id"));
    const judul = String(formData.get("judul") || "").trim();
    const mataKuliah = String(formData.get("mataKuliah") || "").trim();
    const deskripsi = String(formData.get("deskripsi") || "").trim();
    const tenggatRaw = String(formData.get("tenggat") || "").trim();

    if (!id || !judul || !mataKuliah || !deskripsi || !tenggatRaw) return;

    const tenggat = new Date(tenggatRaw);
    if (Number.isNaN(tenggat.getTime())) return;

    await prisma.tugas.update({
        where: { id },
        data: { judul, mataKuliah, deskripsi, tenggat },
    });

    revalidatePath("/");
}

export async function toggleStatusTugas(formData: FormData) {
    const id = Number(formData.get("id"));
    const statusSaatIni = formData.get("selesai") === "true";

    if (!id) return;

    await prisma.tugas.update({
        where: { id },
        data: { selesai: !statusSaatIni },
    });

    revalidatePath("/");
}

export async function deleteTugas(formData: FormData) {
    const id = Number(formData.get("id"));
    if (!id) return;

    await prisma.tugas.delete({
        where: { id },
    });

    revalidatePath("/");
}