"use client";

import { tampilkanPesan } from "@/lib/notifikasi";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z.object({
  nama: z.string().trim().min(1, "Nama wajib diisi.").max(80, "Nama terlalu panjang."),
  noWa: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[0-9]{7,12}$/, "Nomor WhatsApp tidak valid. Contoh: 081234567890"),
});

function rapikanWa(no: string) {
  const angka = no.replace(/\D/g, "");
  return angka.startsWith("0") ? `62${angka.slice(1)}` : angka;
}

type Props = { email: string; nama: string; noWa: string };

export default function FormProfil({ email, nama: namaAwal, noWa: waAwal }: Props) {
  const [nama, setNama] = useState(namaAwal);
  const [noWa, setNoWa] = useState(waAwal.startsWith("62") ? `0${waAwal.slice(2)}` : waAwal);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nama, noWa });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient().auth.updateUser({
      data: { nama: cek.data.nama, no_wa: rapikanWa(cek.data.noWa) },
    });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }
    tampilkanPesan("Profil disimpan");
    setStatus("sukses");
  }

  return (
    <form onSubmit={kirim} className="grid gap-3 rounded-2xl border border-garis/60 bg-white p-4" noValidate>
      <h2 className="font-judul text-base font-bold">Profil pemilik</h2>
      <label className="grid gap-1.5 text-sm font-medium">
        Nama
        <input value={nama} onChange={(e) => { setNama(e.target.value); setStatus("idle"); }} className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Nomor WhatsApp
        <input type="tel" value={noWa} onChange={(e) => { setNoWa(e.target.value); setStatus("idle"); }} className={kolom} />
      </label>
      <p className="text-xs text-redup">Email: {email}</p>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status === "loading"} className={`h-11 rounded-xl text-sm font-semibold disabled:opacity-60 ${status === "sukses" ? "bg-green-50 text-green-800" : "bg-ungu text-white hover:bg-ungu-tua"}`}>
        {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan" : "Simpan profil"}
      </button>
    </form>
  );
}