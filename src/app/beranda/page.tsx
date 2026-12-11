import { Suspense } from "react";
import Logo from "@/components/merek/logo";
import TombolKeluar from "@/components/auth/tombol-keluar";
import Sambutan from "@/components/beranda/sambutan";
import BerandaKosong from "@/components/beranda/beranda-kosong";
import { getPengguna } from "@/lib/auth";
import { getKosSaya } from "@/lib/data/kos";

export default function BerandaPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 py-6">
      <Suspense fallback={<p className="text-sm text-redup">Memuat...</p>}>
        <IsiBeranda />
      </Suspense>
    </main>
  );
}

async function IsiBeranda() {
  const [pengguna, kos] = await Promise.all([getPengguna(), getKosSaya()]);

  if (!kos) return <Sambutan nama={pengguna.nama} />;
  if (kos.jumlahPenghuni === 0) return <BerandaKosong kos={kos} />;

  // Sementara: beranda lengkap (tagihan, belum bayar) dibuat di Tahap 5
  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <Logo />
        <TombolKeluar />
      </div>
      <div className="rounded-2xl bg-tinta p-6 text-white">
        <p className="font-judul text-2xl font-bold">{kos.nama}</p>
        <p className="mt-2 text-sm text-lembut">
          {kos.jumlahPenghuni} penghuni · {kos.jumlahKamar - kos.jumlahPenghuni} kamar kosong
        </p>
      </div>
    </div>
  );
}