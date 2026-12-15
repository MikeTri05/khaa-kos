import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import TombolKembali from "@/components/app/tombol-kembali";
import KelolaKamar from "@/components/pengaturan/kelola-kamar";
import { getKosSaya } from "@/lib/data/kos";
import { getKamarLengkap } from "@/lib/data/kamar";

export const metadata: Metadata = { title: "Nomor & harga kamar · Khaa Kos" };

export default function KelolaKamarPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md lg:max-w-xl lg:pt-10 px-5 py-6">
      <Suspense fallback={<Memuat />}>
        <IsiKelola />
      </Suspense>
    </main>
  );
}

async function IsiKelola() {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  const kamar = await getKamarLengkap(kos.id);

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <TombolKembali cadangan="/pengaturan" />
        <h1 className="font-judul text-[22px] font-bold">Nomor &amp; harga kamar</h1>
      </div>
      <p className="rounded-xl bg-ungu/10 px-4 py-3 text-sm leading-relaxed text-ungu-tua">
        Perubahan harga berlaku mulai tagihan bulan depan. Kamar yang pernah dihuni tidak bisa dihapus.
      </p>
      <KelolaKamar
        kamar={kamar.map((k) => ({ id: k.id, nomor: k.nomor, harga: k.harga, terisi: k.status !== "kosong", penghuni: k.penghuni }))}
      />
    </div>
  );
}