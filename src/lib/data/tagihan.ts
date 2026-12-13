import { createClient } from "@/lib/supabase/server";
import { awalBulan, hariIniWib } from "@/lib/format";

export type BarisTagihan = {
  id: string;
  jumlah: number;
  jatuhTempo: string;
  dibayarPada: string | null;
  nama: string;
  noWa: string | null;
  kamar: string;
};

type Mentah = {
  id: string;
  jumlah: number;
  jatuh_tempo: string;
  dibayar_pada: string | null;
  penghuni: { nama: string; no_wa: string | null; kamar: { nomor: string } | null } | null;
};

// Siapkan tagihan bulan ini (aman dipanggil berkali-kali), lalu ambil semuanya
export async function getTagihanBulanIni() {
  const supabase = await createClient();
  const hariIni = hariIniWib();
  const periode = awalBulan(hariIni);

  await supabase.rpc("siapkan_tagihan", { p_periode: periode });

  const { data } = await supabase
    .from("tagihan")
    .select("id, jumlah, jatuh_tempo, dibayar_pada, penghuni(nama, no_wa, kamar(nomor))")
    .eq("periode", periode)
    .order("jatuh_tempo");

  const baris: BarisTagihan[] = ((data ?? []) as unknown as Mentah[]).map((t) => ({
    id: t.id,
    jumlah: t.jumlah,
    jatuhTempo: t.jatuh_tempo,
    dibayarPada: t.dibayar_pada,
    nama: t.penghuni?.nama ?? "Penghuni",
    noWa: t.penghuni?.no_wa ?? null,
    kamar: t.penghuni?.kamar?.nomor ?? "-",
  }));

  return { hariIni, periode, baris };
}