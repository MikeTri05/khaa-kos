import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import FormPenghuni from "@/components/penghuni/form-penghuni";
import { getKosSaya } from "@/lib/data/kos";
import { getKamarKosong } from "@/lib/data/penghuni";
import { hariIniWib } from "@/lib/format";

export const metadata: Metadata = { title: "Tambah penghuni · Khaa Kos" };

type Props = { searchParams: Promise<{ kamar?: string | string[] }> };

export default function TambahPenghuniPage({ searchParams }: Props) {
  return (
    <main className="mx-auto min-h-dvh max-w-md lg:max-w-xl lg:pt-10 px-5 py-6">
      <Suspense fallback={<p className="text-sm text-redup">Memuat...</p>}>
        <IsiTambah searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function IsiTambah({ searchParams }: Props) {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  const [{ kamar: kamarAwal }, kamar] = await Promise.all([searchParams, getKamarKosong(kos.id)]);

  return (
    <FormPenghuni
      kamar={kamar}
      tanggalDefault={hariIniWib()}
      tempoDefault={kos.tgl_jatuh_tempo ?? 0}
      pertama={kos.jumlahPenghuni === 0}
      kamarAwal={typeof kamarAwal === "string" ? kamarAwal : undefined}
    />
  );
}