import { createClient } from "@/lib/supabase/server";

// Batas kamar pemilik yang login. Belum ada baris langganan = paket gratis 5 kamar.
export async function getBatasKamar(): Promise<number> {
  const supabase = await createClient();
  const { data } = await supabase.from("langganan").select("batas_kamar").maybeSingle();
  return data?.batas_kamar ?? 5;
}