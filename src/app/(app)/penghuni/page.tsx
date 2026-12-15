import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import MenuBawah from "@/components/app/menu-bawah";
import DaftarPenghuni from "@/components/penghuni/daftar-penghuni";
import { getKosSaya } from "@/lib/data/kos";
import { getDaftarPenghuni } from "@/lib/data/penghuni";

export const metadata: Metadata = { title: "Penghuni · Khaa Kos" };

export default function PenghuniPage() {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md lg:max-w-5xl lg:px-10 lg:pt-10 px-5 pb-28 pt-6">
        <Suspense fallback={<Memuat />}>
          <IsiPenghuni />
        </Suspense>
      </main>
      <MenuBawah />
    </>
  );
}

async function IsiPenghuni() {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  const penghuni = await getDaftarPenghuni();
  const belum = penghuni.filter((p) => p.status === "belum" || p.status === "telat").length;

  return (
    <div className="grid gap-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-judul text-2xl font-bold">Penghuni</h1>
          <p className="mt-1 text-sm text-redup">
            {penghuni.length} aktif · {belum} belum bayar bulan ini
          </p>
        </div>
        <Link href="/penghuni/tambah" className="flex h-11 items-center rounded-full bg-ungu px-4 text-sm font-semibold text-white hover:bg-ungu-tua">
          + Tambah
        </Link>
      </div>
      <DaftarPenghuni penghuni={penghuni} />
    </div>
  );
}