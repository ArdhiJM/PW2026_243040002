import Link from "next/link";
import {
  createTugas,
  deleteTugas,
  getTugas,
  toggleStatusTugas,
  updateTugas,
} from "./actions";

interface HomePageProps {
  searchParams: Promise<{ q?: string }>;
}

function formatInputDate(date: Date) {
  return date.toISOString().split("T")[0];
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const kataKunci = (params.q || "").trim();
  const daftarTugas = await getTugas(kataKunci);
  const jumlahSelesai = daftarTugas.filter((t) => t.selesai).length;

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-5 py-8 text-slate-900">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            TugasKampus — Daftar Tugas Mahasiswa
          </h1>
          <p className="text-sm text-slate-600">
            Next.js + Prisma ORM + Supabase PostgreSQL (Ardhi Jamil Muchtar • 243040002)
          </p>
        </div>
        <div className="flex gap-2 text-xs font-semibold">
          <span className="rounded-md bg-slate-100 px-3 py-1.5">
            Total: {daftarTugas.length}
          </span>
          <span className="rounded-md bg-emerald-100 px-3 py-1.5 text-emerald-800">
            Selesai: {jumlahSelesai}
          </span>
        </div>
      </header>

      <form method="GET" action="/" className="flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={kataKunci}
          placeholder="Cari judul tugas, mata kuliah, atau deskripsi..."
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Cari
        </button>
        {kataKunci && (
          <Link
            href="/"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
          >
            Reset
          </Link>
        )}
      </form>

      <form
        action={createTugas}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-slate-800">Tambah Tugas Baru</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <input
            name="judul"
            placeholder="Judul tugas (misal: Laporan Modul 5)"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            name="mataKuliah"
            placeholder="Mata kuliah (misal: Praktikum Web)"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <textarea
            name="deskripsi"
            placeholder="Catatan atau rincian pengerjaan tugas..."
            required
            rows={2}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2"
          />
          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-600">
              Tenggat Pengumpulan
            </label>
            <input
              type="date"
              name="tenggat"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Simpan ke Supabase
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800">
          {kataKunci
            ? `Hasil Pencarian "${kataKunci}" (${daftarTugas.length})`
            : `Daftar Tugas Tersimpan (${daftarTugas.length})`}
        </h2>

        {daftarTugas.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            Tidak ada data tugas yang ditemukan di database Supabase.
          </p>
        ) : (
          daftarTugas.map((tugas) => (
            <div
              key={tugas.id}
              className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700">
                  {tugas.mataKuliah}
                </span>
                <span
                  className={
                    tugas.selesai
                      ? "font-semibold text-emerald-700"
                      : "font-semibold text-amber-700"
                  }
                >
                  {tugas.selesai ? "Status: Selesai" : "Status: Belum Selesai"}
                </span>
              </div>

              <form action={updateTugas} className="space-y-2">
                <input type="hidden" name="id" value={tugas.id} />
                <div className="grid gap-2 md:grid-cols-3">
                  <input
                    name="judul"
                    defaultValue={tugas.judul}
                    required
                    className="rounded border border-slate-200 px-2.5 py-1.5 text-sm font-semibold md:col-span-2"
                  />
                  <input
                    type="date"
                    name="tenggat"
                    defaultValue={formatInputDate(tugas.tenggat)}
                    required
                    className="rounded border border-slate-200 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <input
                  name="mataKuliah"
                  defaultValue={tugas.mataKuliah}
                  required
                  className="w-full rounded border border-slate-200 px-2.5 py-1 text-xs"
                />
                <textarea
                  name="deskripsi"
                  defaultValue={tugas.deskripsi}
                  required
                  rows={2}
                  className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Simpan Perubahan
                </button>
              </form>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                <form action={toggleStatusTugas}>
                  <input type="hidden" name="id" value={tugas.id} />
                  <input
                    type="hidden"
                    name="selesai"
                    value={String(tugas.selesai)}
                  />
                  <button
                    type="submit"
                    className="rounded border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tugas.selesai ? "Tandai Belum Selesai" : "Tandai Selesai"}
                  </button>
                </form>

                <form action={deleteTugas}>
                  <input type="hidden" name="id" value={tugas.id} />
                  <button
                    type="submit"
                    className="text-xs font-semibold text-red-600 underline"
                  >
                    Hapus Tugas
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}