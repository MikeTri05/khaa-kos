"use client";

import Link from "next/link";
import { useState } from "react";
import { inisial } from "@/lib/format";
import { LABEL_STATUS } from "@/lib/status";
import type { PenghuniRingkas } from "@/lib/data/penghuni";

export default function DaftarPenghuni({ penghuni }: { penghuni: PenghuniRingkas[] }) {
  const [cari, setCari] = useState("");
  const q = cari.trim().toLowerCase();
  const tampil = penghuni.filter((p) => !q || p.nama.toLowerCase().includes(q) || p.kamar.includes(q));

  return (
    <div className="grid gap-4">
      <label className="flex h-12 w-full items-center lg:max-w-md gap-2.5 rounded-xl border border-garis bg-white px-4 text-redup focus-within:border-ungu focus-within:ring-2 focus-within:ring-ungu/20">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input type="search" aria-label="Cari penghuni" value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari nama atau nomor kamar" className="min-w-0 flex-1 bg-transparent text-[15px] text-tinta outline-none" />
      </label>

      {tampil.length === 0 ? (
        <p className="rounded-2xl bg-white px-4 py-6 text-center text-sm text-redup">
          {penghuni.length === 0 ? "Belum ada penghuni aktif." : "Tidak ada penghuni yang cocok."}
        </p>
      ) : (
        <ul className="grid gap-2.5 lg:grid-cols-2 lg:gap-3">
          {tampil.map((p) => (
            <li key={p.id}>
              <Link href={`/penghuni/${p.id}`} className="flex items-center gap-3 rounded-2xl border border-garis/60 bg-white p-3 pl-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ungu/10 text-sm font-semibold text-ungu-tua">{inisial(p.nama)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{p.nama}</span>
                  <span className="block text-xs text-redup">Kamar {p.kamar}</span>
                </span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${LABEL_STATUS[p.status].gaya}`}>
                  {LABEL_STATUS[p.status].teks}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}