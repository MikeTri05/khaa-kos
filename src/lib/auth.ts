import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Pengguna = { id: string; email: string; nama: string; noWa: string };

// Ambil pemilik kos yang sedang login. Belum login → ke halaman masuk.
export async function getPengguna(): Promise<Pengguna> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/masuk");

  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    email: user.email ?? "",
    nama: typeof meta.nama === "string" ? meta.nama : "",
    noWa: typeof meta.no_wa === "string" ? meta.no_wa : "",
  };
}