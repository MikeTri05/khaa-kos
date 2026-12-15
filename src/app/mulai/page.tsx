import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import FormKos from "@/components/kos/form-kos";
import { getKosSaya } from "@/lib/data/kos";

export const metadata: Metadata = { title: "Daftarkan kos · Khaa Kos" };

export default function MulaiPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 py-6">
      <Suspense fallback={<Memuat jenis="form" />}>
        <IsiMulai />
      </Suspense>
    </main>
  );
}

async function IsiMulai() {
  // Sudah punya kos → tidak perlu daftar lagi
  const kos = await getKosSaya();
  if (kos) redirect("/beranda");
  return <FormKos />;
}