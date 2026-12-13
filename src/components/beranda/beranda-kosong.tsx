import Logo from "@/components/merek/logo";
import TombolPengaturan from "@/components/app/tombol-pengaturan";
import type { KosSaya } from "@/lib/data/kos";
import Link from "next/link";

export default function BerandaKosong({ kos }: { kos: KosSaya }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      <div className="flex items-center justify-between lg:col-span-2">
        <Logo />
        <TombolPengaturan />
      </div>

      <div className="grid gap-3.5 rounded-[20px] bg-tinta p-5 text-white">
        <div>
          <p className="font-judul text-lg font-bold">{kos.nama} siap dipakai</p>
          <p className="mt-1 text-sm text-lembut">1 dari 3 langkah selesai</p>
        </div>
        <p className="flex items-center gap-2.5 text-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime text-tinta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
          </span>
          <span className="text-lembut line-through">Daftarkan kos · {kos.jumlahKamar} kamar</span>
        </p>
        <p className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="h-6 w-6 rounded-full border-2 border-lime" />
          Tambah penghuni pertama
        </p>
        <p className="flex items-center gap-2.5 text-sm text-lembut">
          <span className="h-6 w-6 rounded-full border-2 border-white/25" />
          Tagihan pertama terbit otomatis
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Pemasukan bulan ini</span>
          <span className="font-judul text-2xl font-bold">Rp0</span>
          <span className="text-xs text-redup">Belum ada tagihan</span>
        </div>
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Kamar kosong</span>
          <span className="font-judul text-2xl font-bold">{kos.jumlahKamar} kamar</span>
          <span className="text-xs text-redup">dari {kos.jumlahKamar} kamar</span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2.5 rounded-[20px] border-[1.5px] border-dashed lg:col-span-2 border-garis bg-white px-5 py-6 text-center">
        <p className="font-judul text-lg font-bold">Belum ada penghuni</p>
        <p className="text-sm text-redup">Tambahkan penghuni supaya tagihan bulanan dibuat otomatis.</p>
        <Link href="/penghuni/tambah" className="mt-1 flex h-12 items-center gap-2 rounded-2xl bg-ungu px-5 text-sm font-semibold text-white hover:bg-ungu-tua">
          + Tambah penghuni
        </Link>
      </div>
    </div>
  );
}