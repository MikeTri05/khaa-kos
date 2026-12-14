import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const HALAMAN_APP = ["/beranda", "/mulai", "/kamar", "/penghuni", "/tagihan", "/pengaturan", "/atur-password"];
const HALAMAN_TAMU = ["/masuk", "/daftar", "/lupa-password"];

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(daftar) {
          daftar.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          daftar.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  // Menyegarkan sesi login sekaligus mengecek siapa yang sedang login
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const keApp = HALAMAN_APP.some((p) => path === p || path.startsWith(`${p}/`));
  const keTamu = HALAMAN_TAMU.includes(path);

  const alihkan = (tujuan: string) => {
    const url = request.nextUrl.clone();
    url.pathname = tujuan;
    url.search = "";
    const r = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };

  if (!user && (keApp))return alihkan("/masuk");
  if (user && (keTamu || path === "/")) return alihkan("/beranda");

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};