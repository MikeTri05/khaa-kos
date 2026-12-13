import { createClient } from "@/lib/supabase/server";
import { awalBulan, hariIniWib } from "@/lib/format";

export type BarisTagihan = {
  id: string;
  penghuniId: string;
  jumlah: number;
  jatuhTempo: string;
  dibayarPada: string | null;
  metode: "tunai" | "transfer" | null;
  nama: string;
  noWa: string | null;
  kamar: string;
};

type Mentah = {
  id: string;
  penghuni_id: string;
  jumlah: number;
  jatuh_tempo: string;
  dibayar_pada: string | null;
  metode: "tunai" | "transfer" | null;
  penghuni: { nama: string; no_wa: string | null; kamar: { nomor: string } | null } | null;
};

// Semua tagihan pada satu periode (YYYY-MM-01). Tagihan bulan ini disiapkan dulu.
export async function getTagihanPeriode(periode?: string) {
  const supabase = await createClient();
  const hariIni = hariIniWib();
  const bulanIni = awalBulan(hariIni);
  const p = periode ?? bulanIni;

  if (p === bulanIni) {
    await supabase.rpc("siapkan_tagihan", { p_periode: bulanIni });
  }

  const { data } = await supabase
    .from("tagihan")
    .select("id, penghuni_id, jumlah, jatuh_tempo, dibayar_pada, metode, penghuni(nama, no_wa, kamar(nomor))")
    .eq("periode", p)
    .order("jatuh_tempo");

  const baris: BarisTagihan[] = ((data ?? []) as unknown as Mentah[]).map((t) => ({
    id: t.id,
    penghuniId: t.penghuni_id,
    jumlah: t.jumlah,
    jatuhTempo: t.jatuh_tempo,
    dibayarPada: t.dibayar_pada,
    metode: t.metode,
    nama: t.penghuni?.nama ?? "Penghuni",
    noWa: t.penghuni?.no_wa ?? null,
    kamar: t.penghuni?.kamar?.nomor ?? "-",
  }));

  return { hariIni, bulanIni, periode: p, baris };
}

// Dipakai Beranda
export async function getTagihanBulanIni() {
  return getTagihanPeriode();
}