import Memuat from "@/components/app/memuat";
import { Suspense } from "react";
import MenuBawah from "@/components/app/menu-bawah";
import Sambutan from "@/components/beranda/sambutan";
import BerandaKosong from "@/components/beranda/beranda-kosong";
import BerandaUtama from "@/components/beranda/beranda-utama";
import { getPengguna } from "@/lib/auth";
import { getKosSaya } from "@/lib/data/kos";
import { getTagihanBulanIni } from "@/lib/data/tagihan";

export default function BerandaPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md lg:max-w-5xl lg:px-10 lg:pt-10 px-5 py-6">
      <Suspense fallback={<Memuat />}>
        <IsiBeranda />
      </Suspense>
    </main>
  );
}

async function IsiBeranda() {
  const [pengguna, kos] = await Promise.all([getPengguna(), getKosSaya()]);

  // Belum punya kos: tanpa menu bawah
  if (!kos) return <Sambutan nama={pengguna.nama} />;

  if (kos.jumlahPenghuni === 0) {
    return (
      <div className="pb-24">
        <BerandaKosong kos={kos} />
        <MenuBawah />
      </div>
    );
  }

  const { hariIni, periode, baris } = await getTagihanBulanIni();
  return (
    <div className="pb-24">
      <BerandaUtama namaPemilik={pengguna.nama} kos={kos} hariIni={hariIni} periode={periode} baris={baris} />
      <MenuBawah />
    </div>
  );
}