import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import MenuBawah from "@/components/app/menu-bawah";
import DaftarKamar from "@/components/kamar/daftar-kamar";
import { getKosSaya } from "@/lib/data/kos";
import { getKamarLengkap } from "@/lib/data/kamar";

export const metadata: Metadata = { title: "Kamar · Khaa Kos" };

export default function KamarPage() {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md lg:max-w-5xl lg:px-10 lg:pt-10 px-5 pb-28 pt-6">
        <Suspense fallback={<Memuat />}>
          <IsiKamar />
        </Suspense>
      </main>
      <MenuBawah />
    </>
  );
}

async function IsiKamar() {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  const kamar = await getKamarLengkap(kos.id);
  const kosong = kamar.filter((k) => k.status === "kosong").length;

  return (
    <div className="grid gap-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-judul text-2xl font-bold">Kamar</h1>
          <p className="mt-1 text-sm text-redup">
            {kamar.length - kosong} terisi · {kosong} kosong
          </p>
        </div>
        <Link href="/kamar/tambah" className="flex h-11 items-center gap-1.5 rounded-full bg-ungu px-4 text-sm font-semibold text-white hover:bg-ungu-tua">
          + Tambah kamar
        </Link>
      </div>
      <DaftarKamar kamar={kamar} />
    </div>
  );
}