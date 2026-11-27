import { daftarUKM } from '@/data/ukm';
import FilterUKM from '@/components/FilterUKM';

export default function DaftarUKMPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Direktori Unit Kegiatan Mahasiswa</h1>
            <p className="mt-1 text-sm text-slate-600">
                Saring berdasarkan bidang minat atau pilih salah satu UKM untuk melihat jadwal latihan.
            </p>

            <FilterUKM daftarUKM={daftarUKM} />
        </div>
    );
}