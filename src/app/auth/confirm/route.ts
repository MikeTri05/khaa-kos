import type { NextRequest } from "next/server";
import { redirect } from "next/navigation";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const JENIS: EmailOtpType[] = ["email", "signup", "recovery", "email_change", "invite", "magiclink"];

// Tujuan link dari email (konfirmasi akun / atur ulang password)
export async function GET(request: NextRequest) {
  const cari = request.nextUrl.searchParams;
  const tokenHash = cari.get("token_hash");
  const jenis = cari.get("type") as EmailOtpType | null;
  const next = cari.get("next") ?? "/beranda";
  const tujuan = next.startsWith("/") && !next.startsWith("//") ? next : "/beranda";

  if (tokenHash && jenis && JENIS.includes(jenis)) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type: jenis, token_hash: tokenHash });
    if (!error) redirect(tujuan);
  }

  redirect("/link-kedaluwarsa");
}