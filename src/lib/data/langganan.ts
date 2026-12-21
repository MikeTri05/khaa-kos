import { createClient } from "@/lib/supabase/server";

export async function getBatasKamar(): Promise<number> {
  const supabase = await createClient();
  const { data } = await supabase.from("langganan").select("batas_kamar").maybeSingle();
  return data?.batas_kamar ?? 5;
}