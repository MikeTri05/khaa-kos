import { createClient } from "@/lib/supabase/server";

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