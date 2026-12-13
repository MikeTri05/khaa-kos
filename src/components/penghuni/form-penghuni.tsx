"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";
import { rupiah } from "@/lib/format";
import type { KamarKosong } from "@/lib/data/penghuni";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z.object({
  nama: z.string().trim().min(1, "Nama penghuni wajib diisi.").max(80, "Nama terlalu panjang."),
  noWa: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[0-9]{7,12}$/, "Nomor WhatsApp tidak valid. Contoh: 081234567890"),
  kamarId: z.string().min(1, "Pilih kamar."),
  tanggalMasuk: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Isi tanggal masuk."),
  tempo: z.number().int().min(0).max(28),
});

function rapikanWa(no: string) {
  const angka = no.replace(/\D/g, "");
  return angka.startsWith("0") ? `62${angka.slice(1)}` : angka;
}

type Props = { kamar: KamarKosong[]; tanggalDefault: string; tempoDefault: number; pertama: boolean; kamarAwal?: string };

export default function FormPenghuni({ kamar, tanggalDefault, tempoDefault, pertama, kamarAwal }: Props) {
  const [nama, setNama] = useState("");
  const [noWa, setNoWa] = useState("");
  const [kamarId, setKamarId] = useState(
    kamar.some((k) => k.id === kamarAwal) ? (kamarAwal as string) : (kamar[0]?.id ?? ""),
  );
  const [tanggalMasuk, setTanggalMasuk] = useState(tanggalDefault);
  const [tempo, setTempo] = useState(tempoDefault);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  const dipilih = kamar.find((k) => k.id === kamarId);
  const tglTempo = tempo === 0 ? Number(tanggalMasuk.slice(8, 10)) || 1 : tempo;

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nama, noWa, kamarId, tanggalMasuk, tempo });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient()
      .from("penghuni")
      .insert({
        nama: cek.data.nama,
        no_wa: rapikanWa(cek.data.noWa),
        kamar_id: cek.data.kamarId,
        tanggal_masuk: cek.data.tanggalMasuk,
        tgl_jatuh_tempo: tglTempo,
      });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    // Beranda otomatis membuat tagihan bulan ini untuk penghuni baru
    window.location.assign("/beranda");
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Link href="/beranda" aria-label="Kembali" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        {pertama ? (
          <div className="flex-1">
            <p className="mb-1.5 text-xs text-redup">Langkah 2 dari 2</p>
            <div className="h-1.5 rounded-full bg-ungu" />
          </div>
        ) : (
          <p className="font-judul text-lg font-bold">Tambah penghuni</p>
        )}
      </div>

      {pertama && (
        <div>
          <h1 className="font-judul text-2xl font-bold">Tambah penghuni pertama</h1>
          <p className="mt-1.5 text-sm text-redup">Nomor WhatsApp dipakai untuk mengirim pengingat tagihan.</p>
        </div>
      )}

      {kamar.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 text-center">
          <p className="font-judul text-lg font-bold">Semua kamar sudah terisi</p>
          <p className="mt-2 text-sm text-redup">Tidak ada kamar kosong untuk penghuni baru.</p>
          <Link href="/beranda" className="mt-4 inline-block font-semibold text-ungu-tua">Kembali ke Beranda</Link>
        </div>
      ) : (
        <form onSubmit={kirim} className="grid gap-4" noValidate>
          <label className="grid gap-1.5 text-sm font-medium">
            Nama penghuni
            <input value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="off" placeholder="Contoh: Andi Saputra" className={kolom} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Nomor WhatsApp
            <input type="tel" value={noWa} onChange={(e) => setNoWa(e.target.value)} placeholder="081234567890" className={kolom} />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1.5 text-sm font-medium">
              Kamar
              <select value={kamarId} onChange={(e) => setKamarId(e.target.value)} className={`${kolom} px-3`}>
                {kamar.map((k) => (
                  <option key={k.id} value={k.id}>Kamar {k.nomor}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Tanggal masuk
              <input type="date" value={tanggalMasuk} onChange={(e) => setTanggalMasuk(e.target.value)} className={`${kolom} px-3`} />
            </label>
          </div>

          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Jatuh tempo tiap bulan</span>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setTempo(0)} className={`h-11 rounded-xl border text-sm font-semibold ${tempo === 0 ? "border-tinta bg-tinta text-white" : "border-garis bg-white"}`}>
                Ikuti tanggal masuk
              </button>
              <button type="button" onClick={() => setTempo(tempoDefault || 1)} className={`h-11 rounded-xl border text-sm font-semibold ${tempo !== 0 ? "border-tinta bg-tinta text-white" : "border-garis bg-white"}`}>
                Setiap tanggal {tempoDefault || 1}
              </button>
            </div>
          </div>

          {dipilih && (
            <p className="rounded-xl bg-ungu/10 px-4 py-3 text-sm leading-relaxed text-ungu-tua">
              Tagihan {rupiah(dipilih.harga)} terbit otomatis setiap bulan, jatuh tempo tanggal {tglTempo}.
            </p>
          )}

          {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

          <button type="submit" disabled={status !== "idle"} className="mt-1 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
            {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan, mengalihkan..." : "Simpan penghuni"}
          </button>
        </form>
      )}
    </div>
  );
}