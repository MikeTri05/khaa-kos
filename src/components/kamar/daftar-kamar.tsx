"use client";

import Link from "next/link";
import { useState } from "react";
import { rupiah } from "@/lib/format";
import type { KamarLengkap, StatusKamar } from "@/lib/data/kamar";

const LABEL: Record<StatusKamar, { teks: string; gaya: string }> = {
  lunas: { teks: "Lunas", gaya: "bg-green-50 text-green-800" },
  belum: { teks: "Belum bayar", gaya: "bg-orange-50 text-orange-800" },
  telat: { teks: "Telat", gaya: "bg-red-50 text-red-700" },
  terisi: { teks: "Terisi", gaya: "bg-latar text-redup" },
  kosong: { teks: "Kosong", gaya: "bg-ungu/10 text-ungu-tua" },
};

type Filter = "semua" | "terisi" | "kosong" | "belum";

export default function DaftarKamar({ kamar }: { kamar: KamarLengkap[] }) {
  const [filter, setFilter] = useState<Filter>("semua");

  const jumlahKosong = kamar.filter((k) => k.status === "kosong").length;
  const jumlahBelum = kamar.filter((k) => k.status === "belum" || k.status === "telat").length;

  const tampil = kamar.filter((k) => {
    if (filter === "kosong") return k.status === "kosong";
    if (filter === "terisi") return k.status !== "kosong";
    if (filter === "belum") return k.status === "belum" || k.status === "telat";
    return true;
  });

  const pilihan: { id: Filter; label: string }[] = [
    { id: "semua", label: `Semua ${kamar.length}` },
    { id: "terisi", label: `Terisi ${kamar.length - jumlahKosong}` },
    { id: "kosong", label: `Kosong ${jumlahKosong}` },
    { id: "belum", label: `Belum bayar ${jumlahBelum}` },
  ];

  return (
    <div className="grid gap-4">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {pilihan.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setFilter(p.id)}
            className={`h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-medium ${filter === p.id ? "border-tinta bg-tinta text-white" : "border-garis bg-white"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {tampil.length === 0 ? (
        <p className="rounded-2xl bg-white px-4 py-6 text-center text-sm text-redup">Tidak ada kamar di kategori ini.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6 lg:gap-3">
          {tampil.map((k) => {
            const isi = (
              <>
                <span className="font-judul text-lg font-bold">{k.nomor}</span>
                <span className="truncate text-xs text-redup">{k.penghuni ?? rupiah(k.harga)}</span>
                <span className={`mt-1 self-start rounded-full px-2 py-0.5 text-[11px] font-semibold ${LABEL[k.status].gaya}`}>
                  {LABEL[k.status].teks}
                </span>
              </>
            );
            return k.status === "kosong" ? (
              <Link
                key={k.id}
                href={`/penghuni/tambah?kamar=${k.id}`}
                aria-label={`Kamar ${k.nomor} kosong, tambah penghuni`}
                className="flex min-h-[92px] flex-col gap-0.5 rounded-2xl border-[1.5px] border-dashed border-garis p-3"
              >
                {isi}
              </Link>
            ) : (
              <Link key={k.id} href={`/penghuni/${k.penghuniId}`} className="flex min-h-[92px] flex-col gap-0.5 rounded-2xl border border-garis/60 bg-white p-3">
                {isi}
              </Link>
            );
          })}
        </div>
      )}

      <p className="text-xs text-redup">Ketuk kamar kosong untuk langsung menambah penghuni.</p>
    </div>
  );
}