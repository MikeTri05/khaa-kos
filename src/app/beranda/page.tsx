import { Suspense } from "react";
import Sambutan from "@/components/beranda/sambutan";
import BerandaKosong from "@/components/beranda/beranda-kosong";
import BerandaUtama from "@/components/beranda/beranda-utama";
import { getPengguna } from "@/lib/auth";
import { getKosSaya } from "@/lib/data/kos";
import { getTagihanBulanIni } from "@/lib/data/tagihan";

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

  const { hariIni, periode, baris } = await getTagihanBulanIni();
  return <BerandaUtama namaPemilik={pengguna.nama} kos={kos} hariIni={hariIni} periode={periode} baris={baris} />;
}