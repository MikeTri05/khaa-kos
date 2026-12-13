import { createClient } from "@/lib/supabase/server";
import { awalBulan, hariIniWib } from "@/lib/format";
import { statusBayar, type StatusBayar } from "@/lib/status";

export type KamarKosong = { id: string; nomor: string; harga: number };

// Kamar milik kos ini yang belum punya penghuni aktif
export async function getKamarKosong(kosId: string): Promise<KamarKosong[]> {
  const supabase = await createClient();

  const [kamar, aktif] = await Promise.all([
    supabase.from("kamar").select("id, nomor, harga").eq("kos_id", kosId).order("nomor"),
    supabase.from("penghuni").select("kamar_id").is("tanggal_keluar", null),
  ]);

  const terisi = new Set((aktif.data ?? []).map((p) => p.kamar_id as string));
  return ((kamar.data ?? []) as KamarKosong[]).filter((k) => !terisi.has(k.id));
}

// ---------- Daftar penghuni aktif ----------
export type PenghuniRingkas = { id: string; nama: string; kamar: string; status: StatusBayar };

type MentahRingkas = { id: string; nama: string; kamar: { nomor: string } | null };
type TagihanMini = { penghuni_id: string; jatuh_tempo: string; dibayar_pada: string | null };

export async function getDaftarPenghuni(): Promise<PenghuniRingkas[]> {
  const supabase = await createClient();
  const hariIni = hariIniWib();
  const periode = awalBulan(hariIni);

  await supabase.rpc("siapkan_tagihan", { p_periode: periode });

  const [penghuni, tagihan] = await Promise.all([
    supabase.from("penghuni").select("id, nama, kamar(nomor)").is("tanggal_keluar", null).order("nama"),
    supabase.from("tagihan").select("penghuni_id, jatuh_tempo, dibayar_pada").eq("periode", periode),
  ]);

  const perPenghuni = new Map(((tagihan.data ?? []) as TagihanMini[]).map((t) => [t.penghuni_id, t]));

  return ((penghuni.data ?? []) as unknown as MentahRingkas[]).map((p) => ({
    id: p.id,
    nama: p.nama,
    kamar: p.kamar?.nomor ?? "-",
    status: statusBayar(perPenghuni.get(p.id), hariIni),
  }));
}

// ---------- Detail satu penghuni ----------
export type TagihanPenghuni = {
  id: string;
  periode: string;
  jumlah: number;
  jatuh_tempo: string;
  dibayar_pada: string | null;
  metode: "tunai" | "transfer" | null;
};

export type DetailPenghuni = {
  id: string;
  nama: string;
  no_wa: string | null;
  tanggal_masuk: string;
  tgl_jatuh_tempo: number;
  tanggal_keluar: string | null;
  kamar: { nomor: string; harga: number } | null;
  tagihan: TagihanPenghuni[];
  hariIni: string;
};

export async function getDetailPenghuni(id: string): Promise<DetailPenghuni | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;

  const supabase = await createClient();
  const hariIni = hariIniWib();

  await supabase.rpc("siapkan_tagihan", { p_periode: awalBulan(hariIni) });

  const [penghuni, tagihan] = await Promise.all([
    supabase
      .from("penghuni")
      .select("id, nama, no_wa, tanggal_masuk, tgl_jatuh_tempo, tanggal_keluar, kamar(nomor, harga)")
      .eq("id", id)
      .maybeSingle(),
    supabase
      .from("tagihan")
      .select("id, periode, jumlah, jatuh_tempo, dibayar_pada, metode")
      .eq("penghuni_id", id)
      .order("periode", { ascending: false })
      .limit(12),
  ]);

  if (!penghuni.data) return null;

  return {
    ...(penghuni.data as unknown as Omit<DetailPenghuni, "tagihan" | "hariIni">),
    tagihan: (tagihan.data ?? []) as TagihanPenghuni[],
    hariIni,
  };
}