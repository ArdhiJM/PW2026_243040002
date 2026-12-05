import Link from 'next/link';

export default async function HalamanReferensi() {
    const res = await fetch('https://dummyjson.com/posts?limit=6', {
        cache: 'no-store',
    });

    if (!res.ok) {
        throw new Error('Gagal mengambil artikel referensi dari DummyJSON.');
    }

    const hasil = await res.json();
    const daftarArtikel = hasil.posts;

    return (
        <section className="space-y-6">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Ide Topik & Artikel (API Publik Gratis)
                    </h1>
                    <p className="text-sm text-slate-600">
                        Data diambil langsung di Server Component dari dummyjson.com/posts.
                    </p>
                </div>
                <Link href="/" className="text-sm font-semibold underline text-slate-800">
                    Kembali ke Daftar Event
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {daftarArtikel.map((post) => (
                    <article
                        key={post.id}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3"
                    >
                        <div>
                            <div className="flex flex-wrap gap-1.5">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                            <h2 className="mt-2 text-base font-bold text-slate-900">
                                {post.title}
                            </h2>
                            <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                                {post.body}
                            </p>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                            <span className="text-slate-500">Views: {post.views}</span>
                            <Link
                                href={`/referensi/${post.id}`}
                                className="font-semibold text-slate-900 underline"
                            >
                                Baca Detail →
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}