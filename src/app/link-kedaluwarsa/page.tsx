import type { Metadata } from "next";
import Link from "next/link";
import KerangkaAuth from "@/components/auth/kerangka-auth";

export const metadata: Metadata = { title: "Link tidak berlaku · Khaa Kos" };

export default function LinkKedaluwarsaPage() {
  return (
    <KerangkaAuth judul="Link tidak berlaku">
      <div className="grid gap-4">
        <p className="text-sm leading-relaxed text-redup">
          Link di email sudah kedaluwarsa atau sudah pernah dipakai. Minta link baru, lalu buka link yang paling baru.
        </p>
        <Link href="/lupa-password" className="flex h-[52px] items-center justify-center rounded-2xl bg-ungu text-[15px] font-semibold text-white hover:bg-ungu-tua">
          Minta link baru
        </Link>
        <Link href="/masuk" className="text-center text-sm font-semibold text-ungu-tua">
          Ke halaman masuk
        </Link>
      </div>
    </KerangkaAuth>
  );
}