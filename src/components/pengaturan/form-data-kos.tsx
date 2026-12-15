"use client";

import { tampilkanPesan } from "@/lib/notifikasi";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z.object({
  nama: z.string().trim().min(1, "Nama kos wajib diisi.").max(80, "Nama kos terlalu panjang."),
  alamat: z.string().trim().max(200, "Alamat terlalu panjang."),
  tempo: z.number().int().min(0).max(28),
});

const PILIHAN_TEMPO = [0, 1, 5, 10, 15, 20, 25];

type Props = { id: string; nama: string; alamat: string; tempo: number };

export default function FormDataKos({ id, nama: namaAwal, alamat: alamatAwal, tempo: tempoAwal }: Props) {
  const [nama, setNama] = useState(namaAwal);
  const [alamat, setAlamat] = useState(alamatAwal);
  const [tempo, setTempo] = useState(tempoAwal);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nama, alamat, tempo });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient()
      .from("kos")
      .update({
        nama: cek.data.nama,
        alamat: cek.data.alamat || null,
        tgl_jatuh_tempo: cek.data.tempo === 0 ? null : cek.data.tempo,
      })
      .eq("id", id);

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }
    tampilkanPesan("Data kos disimpan");
    setStatus("sukses");
  }

  const ubah = () => setStatus("idle");

  return (
    <form onSubmit={kirim} className="grid gap-3 rounded-2xl border border-garis/60 bg-white p-4" noValidate>
      <h2 className="font-judul text-base font-bold">Data kos</h2>
      <label className="grid gap-1.5 text-sm font-medium">
        Nama kos
        <input value={nama} onChange={(e) => { setNama(e.target.value); ubah(); }} className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Alamat
        <input value={alamat} onChange={(e) => { setAlamat(e.target.value); ubah(); }} placeholder="Jalan, kecamatan, kota" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Jatuh tempo bawaan untuk penghuni baru
        <select value={tempo} onChange={(e) => { setTempo(Number(e.target.value)); ubah(); }} className={`${kolom} px-3`}>
          {PILIHAN_TEMPO.map((t) => (
            <option key={t} value={t}>{t === 0 ? "Ikuti tanggal masuk penghuni" : `Setiap tanggal ${t}`}</option>
          ))}
        </select>
      </label>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status === "loading"} className={`h-11 rounded-xl text-sm font-semibold disabled:opacity-60 ${status === "sukses" ? "bg-green-50 text-green-800" : "bg-ungu text-white hover:bg-ungu-tua"}`}>
        {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan" : "Simpan data kos"}
      </button>
    </form>
  );
}