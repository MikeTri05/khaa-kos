"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import Logo from "@/components/merek/logo";
import TombolKeluar from "@/components/auth/tombol-keluar";

const MENU: { href: string; label: string; ikon: ReactNode }[] = [
  { href: "/beranda", label: "Beranda", ikon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" /> },
  { href: "/kamar", label: "Kamar", ikon: <path d="M3 21h18M5 21V4h10v17M15 9h4v12M10 12h.01" /> },
  {
    href: "/penghuni",
    label: "Penghuni",
    ikon: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3" />
      </>
    ),
  },
  { href: "/tagihan", label: "Tagihan", ikon: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z M9 8h6M9 12h6" /> },
  {
    href: "/pengaturan",
    label: "Pengaturan",
    ikon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
      </>
    ),
  },
];

// Hanya tampil di layar lebar (laptop/PC). Di HP diganti menu bawah.
export default function SidebarWeb() {
  return (
    <Suspense fallback={<TampilanSidebar path="" />}>
      <SidebarAktif />
    </Suspense>
  );
}

// Membaca alamat halaman di dalam Suspense, supaya tidak menahan build
function SidebarAktif() {
  return <TampilanSidebar path={usePathname()} />;
}

function TampilanSidebar({ path }: { path: string }) {

  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-8 bg-tinta px-4 py-6 text-white lg:sticky lg:top-0 lg:flex lg:h-dvh">
      <div className="px-2">
        <Logo terang />
      </div>

      <nav aria-label="Menu utama" className="grid gap-1">
        {MENU.map((m) => {
          const aktif = path === m.href || path.startsWith(`${m.href}/`);
          return (
            <Link
              key={m.href}
              href={m.href}
              aria-current={aktif ? "page" : undefined}
              className={`flex h-11 items-center gap-2.5 rounded-xl px-3 text-sm ${aktif ? "bg-white/10 font-semibold text-white" : "text-lembut hover:bg-white/5"}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={aktif ? "#C6F432" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {m.ikon}
              </svg>
              {m.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <TombolKeluar />
      </div>
    </aside>
  );
}