"use client";

import { titipPesan } from "@/lib/notifikasi";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z.object({
  nomor: z.string().trim().min(1, "Nomor kamar wajib diisi.").max(20, "Nomor kamar terlalu panjang."),
  harga: z.number().int().min(1, "Isi harga sewa per bulan.").max(100_000_000, "Harga terlalu besar."),
});

type Props = { kosId: string; nomorSaran: string; hargaSaran: number };

export default function FormKamar({ kosId, nomorSaran, hargaSaran }: Props) {
  const [nomor, setNomor] = useState(nomorSaran);
  const [harga, setHarga] = useState(hargaSaran ? String(hargaSaran) : "");
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  const angkaHarga = Number(harga.replace(/\D/g, "")) || 0;

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nomor, harga: angkaHarga });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient()
      .from("kamar")
      .insert({ kos_id: kosId, nomor: cek.data.nomor, harga: cek.data.harga });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    titipPesan(`Kamar ${cek.data.nomor} disimpan`);
    window.location.assign("/kamar");
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Link href="/kamar" aria-label="Kembali" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        <h1 className="font-judul text-[22px] font-bold">Tambah kamar</h1>
      </div>

      <form onSubmit={kirim} className="grid gap-4" noValidate>
        <label className="grid gap-1.5 text-sm font-medium">
          Nomor atau nama kamar
          <input value={nomor} onChange={(e) => setNomor(e.target.value)} placeholder="Contoh: 06 atau A1" className={kolom} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Sewa per bulan
          <div className="flex h-12 items-center rounded-xl border border-garis bg-white px-3 focus-within:border-ungu focus-within:ring-2 focus-within:ring-ungu/20">
            <span className="text-redup">Rp</span>
            <input inputMode="numeric" value={angkaHarga ? angkaHarga.toLocaleString("id-ID") : ""} onChange={(e) => setHarga(e.target.value)} placeholder="850.000" className="min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none" />
          </div>
        </label>

        <p className="rounded-xl bg-ungu/10 px-4 py-3 text-sm leading-relaxed text-ungu-tua">
          Kamar baru berstatus kosong. Statusnya berubah jadi terisi otomatis saat penghuni ditambahkan.
        </p>

        {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

        <button type="submit" disabled={status !== "idle"} className="mt-1 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
          {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan, mengalihkan..." : "Simpan kamar"}
        </button>
      </form>
    </div>
  );
}