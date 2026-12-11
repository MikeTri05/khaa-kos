import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Pengguna = { id: string; email: string; nama: string };

// Ambil pemilik kos yang sedang login. Belum login → ke halaman masuk.
export async function getPengguna(): Promise<Pengguna> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/masuk");

  const nama = typeof user.user_metadata?.nama === "string" ? user.user_metadata.nama : "";
  return { id: user.id, email: user.email ?? "", nama };
}