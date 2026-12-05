import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailReferensiPage({ params }) {
    const { id } = await params;

    const res = await fetch(`https://dummyjson.com/posts/${id}`, {
        cache: 'no-store',
    });

    if (res.status === 404) {
        notFound();
    }

    if (!res.ok) {
        throw new Error('Gagal memuat detail artikel.');
    }

    const post = await res.json();

    return (
        <article className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Link
                href="/referensi"
                className="text-xs font-semibold text-slate-600 underline"
            >
                ← Kembali ke Daftar Referensi
            </Link>
            <h1 className="text-2xl font-bold text-slate-900">{post.title}</h1>
            <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                    <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                        #{tag}
                    </span>
                ))}
            </div>
            <p className="leading-relaxed text-sm text-slate-700">{post.body}</p>
            <div className="border-t border-slate-100 pt-3 text-xs text-slate-500">
                Likes: {post.reactions?.likes ?? 0} | Dislikes: {post.reactions?.dislikes ?? 0} | Views: {post.views}
            </div>
        </article>
    );
}