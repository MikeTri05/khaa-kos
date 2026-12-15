import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormUbahPenghuni from "@/components/penghuni/form-ubah-penghuni";
import { getDetailPenghuni } from "@/lib/data/penghuni";

export const metadata: Metadata = { title: "Ubah penghuni · Khaa Kos" };

type Props = { params: Promise<{ id: string }> };

export default function UbahPenghuniPage({ params }: Props) {
  return (
    <main className="mx-auto min-h-dvh max-w-md lg:max-w-xl lg:pt-10 px-5 py-6">
      <Suspense fallback={<Memuat jenis="form" />}>
        <IsiUbah params={params} />
      </Suspense>
    </main>
  );
}

async function IsiUbah({ params }: Props) {
  const { id } = await params;
  const d = await getDetailPenghuni(id);
  if (!d || d.tanggal_keluar) notFound();

  const waLokal = d.no_wa?.startsWith("62") ? `0${d.no_wa.slice(2)}` : (d.no_wa ?? "");
  return <FormUbahPenghuni id={d.id} nama={d.nama} noWa={waLokal} tempo={d.tgl_jatuh_tempo} />;
}