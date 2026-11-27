export default function UKMLayout({ children }) {
    return (
        <section className="space-y-6">
            <div className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-4">
                <p className="text-sm font-semibold text-slate-900">
                    Pengumuman Open Recruitment UKM 2026 — Mahasiswa baru maksimal mendaftar pada 2 UKM aktif.
                </p>
                <p className="mt-1 text-xs text-slate-600">
                    Banner informasi ini dirender melalui Nested Layout (app/ukm/layout.js) sehingga tampil
                    konsisten pada halaman daftar maupun halaman profil detail UKM.
                </p>
            </div>
            {children}
        </section>
    );
}