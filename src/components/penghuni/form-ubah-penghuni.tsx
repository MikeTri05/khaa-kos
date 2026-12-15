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
  nama: z.string().trim().min(1, "Nama penghuni wajib diisi.").max(80, "Nama terlalu panjang."),
  noWa: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[0-9]{7,12}$/, "Nomor WhatsApp tidak valid. Contoh: 081234567890"),
  tempo: z.number().int().min(1).max(31),
});

function rapikanWa(no: string) {
  const angka = no.replace(/\D/g, "");
  return angka.startsWith("0") ? `62${angka.slice(1)}` : angka;
}

type Props = { id: string; nama: string; noWa: string; tempo: number };

export default function FormUbahPenghuni({ id, nama: namaAwal, noWa: waAwal, tempo: tempoAwal }: Props) {
  const [nama, setNama] = useState(namaAwal);
  const [noWa, setNoWa] = useState(waAwal);
  const [tempo, setTempo] = useState(tempoAwal);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nama, noWa, tempo });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient()
      .from("penghuni")
      .update({ nama: cek.data.nama, no_wa: rapikanWa(cek.data.noWa), tgl_jatuh_tempo: cek.data.tempo })
      .eq("id", id);

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    titipPesan("Data penghuni disimpan");
    window.location.assign(`/penghuni/${id}`);
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Link href={`/penghuni/${id}`} aria-label="Kembali" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        <h1 className="font-judul text-[22px] font-bold">Ubah data penghuni</h1>
      </div>

      <form onSubmit={kirim} className="grid gap-4" noValidate>
        <label className="grid gap-1.5 text-sm font-medium">
          Nama penghuni
          <input value={nama} onChange={(e) => setNama(e.target.value)} className={kolom} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Nomor WhatsApp
          <input type="tel" value={noWa} onChange={(e) => setNoWa(e.target.value)} className={kolom} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Jatuh tempo tiap bulan
          <select value={tempo} onChange={(e) => setTempo(Number(e.target.value))} className={`${kolom} px-3`}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((t) => (
              <option key={t} value={t}>Setiap tanggal {t}</option>
            ))}
          </select>
        </label>
        <p className="rounded-xl bg-ungu/10 px-4 py-3 text-sm leading-relaxed text-ungu-tua">
          Perubahan jatuh tempo berlaku mulai tagihan bulan depan.
        </p>

        {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

        <button type="submit" disabled={status !== "idle"} className="mt-1 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
          {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan, mengalihkan..." : "Simpan perubahan"}
        </button>
      </form>
    </div>
  );
}