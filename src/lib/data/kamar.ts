import { createClient } from "@/lib/supabase/server";
import { awalBulan, hariIniWib } from "@/lib/format";

export type StatusKamar = "kosong" | "terisi" | "lunas" | "belum" | "telat";

export type KamarLengkap = {
  id: string;
  nomor: string;
  harga: number;
  penghuniId: string | null;
  penghuni: string | null;
  status: StatusKamar;
};

type Kamar = { id: string; nomor: string; harga: number };
type Penghuni = { id: string; nama: string; kamar_id: string };
type Tagihan = { penghuni_id: string; jatuh_tempo: string; dibayar_pada: string | null };

// Semua kamar beserta penghuni aktif dan status bayar bulan ini
export async function getKamarLengkap(kosId: string): Promise<KamarLengkap[]> {
  const supabase = await createClient();
  const hariIni = hariIniWib();
  const periode = awalBulan(hariIni);

  await supabase.rpc("siapkan_tagihan", { p_periode: periode });

  const [kamar, penghuni, tagihan] = await Promise.all([
    supabase.from("kamar").select("id, nomor, harga").eq("kos_id", kosId).order("nomor"),
    supabase.from("penghuni").select("id, nama, kamar_id").is("tanggal_keluar", null),
    supabase.from("tagihan").select("penghuni_id, jatuh_tempo, dibayar_pada").eq("periode", periode),
  ]);

  const penghuniPerKamar = new Map(((penghuni.data ?? []) as Penghuni[]).map((p) => [p.kamar_id, p]));
  const tagihanPerPenghuni = new Map(((tagihan.data ?? []) as Tagihan[]).map((t) => [t.penghuni_id, t]));

  return ((kamar.data ?? []) as Kamar[]).map((k): KamarLengkap => {
    const p = penghuniPerKamar.get(k.id);
    if (!p) return { ...k, penghuniId: null, penghuni: null, status: "kosong" };

    const t = tagihanPerPenghuni.get(p.id);
    let status: StatusKamar = "terisi";
    if (t) status = t.dibayar_pada ? "lunas" : t.jatuh_tempo < hariIni ? "telat" : "belum";

    return { ...k, penghuniId: p.id, penghuni: p.nama, status };
  });
}