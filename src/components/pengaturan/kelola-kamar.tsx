"use client";

import { tampilkanPesan } from "@/lib/notifikasi";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";
import { rupiah } from "@/lib/format";

export type KamarAtur = { id: string; nomor: string; harga: number; terisi: boolean; penghuni: string | null };

function BarisKamar({ k }: { k: KamarAtur }) {
  const router = useRouter();
  const [mode, setMode] = useState<"lihat" | "ubah" | "hapus">("lihat");
  const [nomor, setNomor] = useState(k.nomor);
  const [harga, setHarga] = useState(String(k.harga));
  const [loading, setLoading] = useState(false);
  const [galat, setGalat] = useState("");

  const angkaHarga = Number(harga.replace(/\D/g, "")) || 0;

  async function simpan() {
    setGalat("");
    if (!nomor.trim() || nomor.trim().length > 20) return setGalat("Nomor kamar 1–20 karakter.");
    if (angkaHarga < 1 || angkaHarga > 100_000_000) return setGalat("Isi harga sewa yang benar.");

    setLoading(true);
    const { error } = await createClient().from("kamar").update({ nomor: nomor.trim(), harga: angkaHarga }).eq("id", k.id);
    setLoading(false);
    if (error) return setGalat(pesanGalat(error.message));
    setMode("lihat");
    tampilkanPesan(`Kamar ${nomor.trim()} disimpan`);
    router.refresh();
  }

  async function hapus() {
    setGalat("");
    setLoading(true);
    const { error } = await createClient().from("kamar").delete().eq("id", k.id);
    setLoading(false);
    if (error) return setGalat(pesanGalat(error.message));
    tampilkanPesan(`Kamar ${k.nomor} dihapus`);
    router.refresh();
  }

  return (
    <li className="grid gap-2.5 border-b border-garis/40 py-3 last:border-b-0">
      {mode === "ubah" ? (
        <div className="grid grid-cols-[1fr_1.4fr] gap-2">
          <input aria-label="Nomor kamar" value={nomor} onChange={(e) => setNomor(e.target.value)} className="h-11 min-w-0 rounded-xl border border-garis px-3 text-sm" />
          <div className="flex h-11 items-center rounded-xl border border-garis px-3 text-sm">
            <span className="text-redup">Rp</span>
            <input aria-label="Harga per bulan" inputMode="numeric" value={angkaHarga ? angkaHarga.toLocaleString("id-ID") : ""} onChange={(e) => setHarga(e.target.value)} className="min-w-0 flex-1 bg-transparent px-2 outline-none" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold">Kamar {k.nomor}</p>
            <p className="truncate text-xs text-redup">{rupiah(k.harga)} / bulan · {k.terisi ? k.penghuni : "Kosong"}</p>
          </div>
          {mode === "lihat" && (
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setMode("ubah")} className="h-9 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Ubah</button>
              {!k.terisi && (
                <button type="button" onClick={() => setMode("hapus")} className="h-9 rounded-full border border-red-200 bg-white px-3 text-xs font-semibold text-red-700">Hapus</button>
              )}
            </div>
          )}
        </div>
      )}

      {mode === "ubah" && (
        <div className="flex justify-end gap-1.5">
          <button type="button" onClick={() => { setMode("lihat"); setNomor(k.nomor); setHarga(String(k.harga)); setGalat(""); }} className="h-9 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Batal</button>
          <button type="button" onClick={simpan} disabled={loading} className="h-9 rounded-full bg-ungu px-4 text-xs font-semibold text-white disabled:opacity-60">{loading ? "Menyimpan..." : "Simpan"}</button>
        </div>
      )}

      {mode === "hapus" && (
        <div className="flex items-center justify-end gap-1.5">
          <span className="mr-auto text-xs text-redup">Hapus kamar {k.nomor}?</span>
          <button type="button" onClick={() => setMode("lihat")} className="h-9 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Tidak</button>
          <button type="button" onClick={hapus} disabled={loading} className="h-9 rounded-full bg-red-700 px-3 text-xs font-semibold text-white disabled:opacity-60">{loading ? "Menghapus..." : "Ya, hapus"}</button>
        </div>
      )}

      {galat && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{galat}</p>}
    </li>
  );
}

export default function KelolaKamar({ kamar }: { kamar: KamarAtur[] }) {
  return (
    <ul className="rounded-2xl border border-garis/60 bg-white px-4">
      {kamar.map((k) => (
        <BarisKamar key={k.id} k={k} />
      ))}
    </ul>
  );
}