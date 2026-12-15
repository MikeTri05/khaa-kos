import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import MenuBawah from "@/components/app/menu-bawah";
import DaftarTagihan, { type ItemTagihan } from "@/components/tagihan/daftar-tagihan";
import { getKosSaya } from "@/lib/data/kos";
import { getTagihanPeriode, type BarisTagihan } from "@/lib/data/tagihan";
import { geserBulan, hariIniWib, awalBulan, namaBulan, rupiah, selisihHari, tanggalPendek } from "@/lib/format";
import { linkPengingat } from "@/lib/wa";

export const metadata: Metadata = { title: "Tagihan · Khaa Kos" };

type Props = { searchParams: Promise<{ bulan?: string | string[] }> };

export default function TagihanPage({ searchParams }: Props) {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md lg:max-w-5xl lg:px-10 lg:pt-10 px-5 pb-28 pt-6">
        <Suspense fallback={<Memuat />}>
          <IsiTagihan searchParams={searchParams} />
        </Suspense>
      </main>
      <MenuBawah />
    </>
  );
}

async function IsiTagihan({ searchParams }: Props) {
  const kos = await getKosSaya();
  if (!kos) redirect("/mulai");

  // ?bulan=2026-11 → periode 2026-11-01 (tidak boleh melewati bulan ini)
  const { bulan } = await searchParams;
  const bulanIni = awalBulan(hariIniWib());
  let periode = bulanIni;
  if (typeof bulan === "string" && /^\d{4}-\d{2}$/.test(bulan) && `${bulan}-01` <= bulanIni) {
    periode = `${bulan}-01`;
  }

  const { hariIni, baris } = await getTagihanPeriode(periode);

  const jadiItem = (b: BarisTagihan): ItemTagihan => {
    const telatHari = selisihHari(b.jatuhTempo, hariIni);
    const keterangan = b.dibayarPada
      ? `lunas ${tanggalPendek(b.dibayarPada)} · ${b.metode === "transfer" ? "transfer" : "tunai"}`
      : telatHari > 0
        ? `telat ${telatHari} hari`
        : `jatuh tempo ${tanggalPendek(b.jatuhTempo)}`;
    return {
      id: b.id,
      penghuniId: b.penghuniId,
      nama: b.nama,
      kamar: b.kamar,
      jumlah: b.jumlah,
      keterangan,
      telat: !b.dibayarPada && telatHari > 0,
      waLink: linkPengingat({ noWa: b.noWa, nama: b.nama, kos: kos.nama, kamar: b.kamar, periode, jumlah: b.jumlah, jatuhTempo: b.jatuhTempo }),
    };
  };

  const belum = baris.filter((b) => !b.dibayarPada).map(jadiItem);
  const lunas = baris.filter((b) => b.dibayarPada).map(jadiItem);
  const jumlah = (xs: ItemTagihan[]) => xs.reduce((a, t) => a + t.jumlah, 0);
  const total = jumlah(belum) + jumlah(lunas);
  const persen = total ? Math.round((jumlah(lunas) / total) * 100) : 0;

  const sebelum = geserBulan(periode, -1).slice(0, 7);
  const sesudah = geserBulan(periode, 1).slice(0, 7);
  const bisaMaju = periode < bulanIni;

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-judul text-2xl font-bold">Tagihan</h1>
        <p className="mt-1 text-sm text-redup">Dibuat otomatis setiap bulan untuk penghuni aktif</p>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-garis/60 bg-white p-1.5">
        <Link href={`/tagihan?bulan=${sebelum}`} aria-label="Bulan sebelumnya" className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-latar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        <span className="font-judul font-bold">{namaBulan(periode)}</span>
        {bisaMaju ? (
          <Link href={`/tagihan?bulan=${sesudah}`} aria-label="Bulan berikutnya" className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-latar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </Link>
        ) : (
          <span className="h-10 w-10" aria-hidden="true" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Sudah lunas</span>
          <span className="font-judul text-lg font-bold text-green-800">{rupiah(jumlah(lunas))}</span>
          <div className="h-1.5 overflow-hidden rounded-full bg-garis/60">
            <div className="h-full rounded-full bg-green-600" style={{ width: `${persen}%` }} />
          </div>
        </div>
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Belum bayar</span>
          <span className="font-judul text-lg font-bold text-orange-800">{rupiah(jumlah(belum))}</span>
          <span className="text-xs text-redup">dari total {rupiah(total)}</span>
        </div>
      </div>

      {baris.length === 0 ? (
        <p className="rounded-2xl bg-white px-4 py-6 text-center text-sm text-redup">Tidak ada tagihan di bulan ini.</p>
      ) : (
        <DaftarTagihan belum={belum} lunas={lunas} />
      )}
    </div>
  );
}