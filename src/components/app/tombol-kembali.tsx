"use client";

import { useRouter } from "next/navigation";

// Kembali ke halaman sebelumnya; kalau tidak ada riwayat, ke halaman cadangan
export default function TombolKembali({ cadangan }: { cadangan: string }) {
  const router = useRouter();

  function kembali() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(cadangan);
    }
  }

  return (
    <button
      type="button"
      onClick={kembali}
      aria-label="Kembali"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
  );
}