"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

const MENU: { href: string; label: string; ikon: ReactNode }[] = [
  { href: "/beranda", label: "Beranda", ikon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" /> },
  { href: "/kamar", label: "Kamar", ikon: <path d="M3 21h18M5 21V4h10v17M15 9h4v12M10 12h.01" /> },
  { href: "/tagihan", label: "Tagihan", ikon: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z M9 8h6M9 12h6" /> },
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
];

export default function MenuBawah() {
  return (
    <Suspense fallback={<TampilanMenu path="" />}>
      <MenuAktif />
    </Suspense>
  );
}


function MenuAktif() {
  return <TampilanMenu path={usePathname()} />;
}

function TampilanMenu({ path }: { path: string }) {

  return (
    <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-20 border-t border-garis/60 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="mx-auto grid h-[68px] max-w-md grid-cols-4">
        {MENU.map((m) => {
          const aktif = path === m.href || (m.href !== "/penghuni" && path.startsWith(`${m.href}/`)) || (m.href === "/penghuni" && path === "/penghuni");
          return (
            <Link
              key={m.href}
              href={m.href}
              aria-current={aktif ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] ${aktif ? "font-semibold text-ungu" : "text-redup"}`}
            >
              <span className={`grid h-7 w-14 place-items-center rounded-full transition-colors ${aktif ? "bg-ungu/10" : ""}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {m.ikon}
                </svg>
              </span>
              {m.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}