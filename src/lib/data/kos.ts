import { createClient } from "@/lib/supabase/server";

export type KosSaya = {
  id: string;
  nama: string;
  alamat: string | null;
  tgl_jatuh_tempo: number | null;
  jumlahKamar: number;
  jumlahPenghuni: number;
};

// Kos milik pemilik yang sedang login (RLS memastikan hanya miliknya). Belum ada → null.
export async function getKosSaya(): Promise<KosSaya | null> {
  const supabase = await createClient();

  const { data: kos } = await supabase
    .from("kos")
    .select("id, nama, alamat, tgl_jatuh_tempo")
    .order("created_at")
    .limit(1)
    .maybeSingle();

  if (!kos) return null;

  const [kamar, penghuni] = await Promise.all([
    supabase.from("kamar").select("id", { count: "exact", head: true }).eq("kos_id", kos.id),
    supabase.from("penghuni").select("id", { count: "exact", head: true }).is("tanggal_keluar", null),
  ]);

  return {
    ...kos,
    jumlahKamar: kamar.count ?? 0,
    jumlahPenghuni: penghuni.count ?? 0,
  };
}