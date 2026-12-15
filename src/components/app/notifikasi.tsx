"use client";

import { useEffect, useState } from "react";
import { ACARA_NOTIFIKASI, ambilTitipan } from "@/lib/notifikasi";

type Pesan = { teks: string; id: number };

// Pesan singkat di bawah layar setelah data tersimpan, hilang sendiri setelah 3,5 detik
export default function Notifikasi() {
  const [pesan, setPesan] = useState<Pesan | null>(null);

  useEffect(() => {
    const tampil = (teks: string) => setPesan({ teks, id: Date.now() });
    const dengar = (e: Event) => tampil((e as CustomEvent<string>).detail);
    window.addEventListener(ACARA_NOTIFIKASI, dengar);

    // Pesan titipan dari halaman sebelumnya
    const titipan = ambilTitipan();
    const jeda = titipan ? setTimeout(() => tampil(titipan), 150) : undefined;

    return () => {
      window.removeEventListener(ACARA_NOTIFIKASI, dengar);
      clearTimeout(jeda);
    };
  }, []);

  useEffect(() => {
    if (!pesan) return;
    const t = setTimeout(() => setPesan(null), 3500);
    return () => clearTimeout(t);
  }, [pesan]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(84px+env(safe-area-inset-bottom))] z-30 flex justify-center px-5 lg:bottom-8"
    >
      {pesan && (
        <p
          key={pesan.id}
          className="notifikasi-muncul flex items-center gap-2.5 rounded-full bg-tinta py-3 pl-3 pr-5 text-sm font-medium text-white shadow-[0_12px_30px_-10px_rgba(20,18,36,0.6)]"
        >
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-tinta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          {pesan.teks}
        </p>
      )}
    </div>
  );
}