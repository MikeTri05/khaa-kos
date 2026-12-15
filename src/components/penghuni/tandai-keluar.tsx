"use client";

import { titipPesan } from "@/lib/notifikasi";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

type Props = { id: string; nama: string; hariIni: string; tanggalMasuk: string };

export default function TandaiKeluar({ id, nama, hariIni, tanggalMasuk }: Props) {
  const [buka, setBuka] = useState(false);
  const [tanggal, setTanggal] = useState(hariIni);
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [galat, setGalat] = useState("");

  async function simpan() {
    setGalat("");
    if (tanggal < tanggalMasuk) {
      setGalat("Tanggal keluar tidak boleh sebelum tanggal masuk.");
      return;
    }
    if (tanggal > hariIni) {
      setGalat("Tanggal keluar tidak boleh di masa depan.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient().from("penghuni").update({ tanggal_keluar: tanggal }).eq("id", id);
    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }
    titipPesan("Penghuni ditandai keluar");
    window.location.assign("/penghuni");
  }

  if (!buka) {
    return (
      <button type="button" onClick={() => setBuka(true)} className="h-12 rounded-2xl border border-red-200 bg-white text-sm font-semibold text-red-700">
        Tandai keluar dari kos
      </button>
    );
  }

  return (
    <div className="grid gap-3 rounded-2xl border border-red-200 bg-white p-4">
      <p className="font-semibold">Kapan {nama} keluar?</p>
      <input type="date" value={tanggal} min={tanggalMasuk} max={hariIni} onChange={(e) => setTanggal(e.target.value)} className="h-12 rounded-xl border border-garis bg-white px-3 text-[15px]" />
      <p className="text-sm leading-relaxed text-redup">
        Kamar akan kembali kosong dan tagihan bulan berikutnya tidak dibuat lagi. Riwayat bayar tetap tersimpan.
      </p>
      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setBuka(false)} className="h-11 rounded-xl border border-garis bg-white text-sm font-semibold">Batal</button>
        <button type="button" onClick={simpan} disabled={status === "loading"} className="h-11 rounded-xl bg-red-700 text-sm font-semibold text-white disabled:opacity-60">
          {status === "loading" ? "Menyimpan..." : "Ya, keluar"}
        </button>
      </div>
    </div>
  );
}