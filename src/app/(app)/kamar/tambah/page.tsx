import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import FormKamar from "@/components/kamar/form-kamar";
import { getKosSaya } from "@/lib/data/kos";
import { getKamarLengkap } from "@/lib/data/kamar";
import { getBatasKamar } from "@/lib/data/langganan";
import { linkAdmin } from "@/lib/wa";

export const metadata: Metadata = { title: "Tambah kamar · Khaa Kos" };

export default function TambahKamarPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-md px-5 py-6 lg:max-w-xl lg:pt-10">
      <Suspense fallback={<Memuat jenis="form" />}>
        <IsiTambahKamar />
      </Suspense>
    </main>
  );
}

async function IsiTambahKamar() {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  const [kamar, batas] = await Promise.all([getKamarLengkap(kos.id), getBatasKamar()]);

  if (kamar.length >= batas) return <BatasPenuh jumlah={kamar.length} batas={batas} />;

  // Saran nomor: angka terbesar + 1. Saran harga: ikuti kamar terakhir.
  const angka = kamar.map((k) => Number.parseInt(k.nomor, 10)).filter((n) => Number.isFinite(n));
  const nomorSaran = String((angka.length ? Math.max(...angka) : 0) + 1).padStart(2, "0");
  const hargaSaran = kamar.at(-1)?.harga ?? 0;

  return <FormKamar kosId={kos.id} nomorSaran={nomorSaran} hargaSaran={hargaSaran} />;
}

function BatasPenuh({ jumlah, batas }: { jumlah: number; batas: number }) {
  const link = linkAdmin(
    `Halo Khaa Works, saya mau menambah kamar di Khaa Kos. Sekarang ada ${jumlah} kamar.`,
  );

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Link href="/kamar" aria-label="Kembali" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        <h1 className="font-judul text-[22px] font-bold">Tambah kamar</h1>
      </div>

      <div className="rounded-2xl bg-tinta p-6 text-white">
        <p className="text-sm text-lembut">Kamar terpakai</p>
        <p className="mt-1 font-judul text-3xl font-bold">
          {jumlah} <span className="text-lg text-lembut">/ {batas}</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-lembut">
          Paket kamu maksimal {batas} kamar. Hubungi kami untuk menambah jumlah kamar.
        </p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block rounded-xl bg-lime px-6 py-3 text-center font-semibold text-tinta hover:brightness-95"
        >
          Chat lewat WhatsApp
        </a>
      </div>
    </div>
  );
}