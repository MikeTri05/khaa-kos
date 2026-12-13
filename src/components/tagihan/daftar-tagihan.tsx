"use client";

import Link from "next/link";
import { useState } from "react";
import AksiTagihan from "@/components/tagihan/aksi-tagihan";
import BatalLunas from "@/components/tagihan/batal-lunas";
import { rupiah } from "@/lib/format";

export type ItemTagihan = {
  id: string;
  penghuniId: string;
  nama: string;
  kamar: string;
  jumlah: number;
  keterangan: string;
  telat: boolean;
  waLink: string | null;
};

type Props = { belum: ItemTagihan[]; lunas: ItemTagihan[] };

export default function DaftarTagihan({ belum, lunas }: Props) {
  const [tab, setTab] = useState<"belum" | "lunas">(belum.length > 0 ? "belum" : "lunas");
  const daftar = tab === "belum" ? belum : lunas;

  const gayaTab = (aktif: boolean) =>
    `h-10 rounded-[9px] text-[13px] font-semibold ${aktif ? "bg-white text-tinta shadow-sm" : "text-redup"}`;

  return (
    <div className="grid gap-3">
      <div role="tablist" className="grid grid-cols-2 rounded-xl bg-garis/50 p-1 lg:max-w-sm">
        <button type="button" role="tab" aria-selected={tab === "belum"} onClick={() => setTab("belum")} className={gayaTab(tab === "belum")}>
          Belum bayar ({belum.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === "lunas"} onClick={() => setTab("lunas")} className={gayaTab(tab === "lunas")}>
          Lunas ({lunas.length})
        </button>
      </div>

      {daftar.length === 0 ? (
        <p className="rounded-2xl bg-white px-4 py-6 text-center text-sm text-redup">
          {tab === "belum" ? "Semua tagihan bulan ini sudah lunas." : "Belum ada tagihan yang lunas."}
        </p>
      ) : (
        <ul className="grid gap-2.5 lg:grid-cols-2 lg:gap-3">
          {daftar.map((t) => (
            <li key={t.id} className="flex items-center gap-3 rounded-2xl border border-garis/60 bg-white p-3 pl-3.5">
              <Link href={`/penghuni/${t.penghuniId}`} className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{t.nama}</span>
                <span className={`block text-xs ${t.telat ? "text-red-700" : "text-redup"}`}>
                  Kamar {t.kamar} · {t.keterangan}
                </span>
                <span className="mt-0.5 block text-xs font-semibold">{rupiah(t.jumlah)}</span>
              </Link>
              {tab === "belum" ? <AksiTagihan id={t.id} waLink={t.waLink} /> : <BatalLunas id={t.id} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}