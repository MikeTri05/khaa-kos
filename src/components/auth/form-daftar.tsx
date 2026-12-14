"use client";

import Link from "next/link";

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
  email: z.email("Email tidak valid."),
  password: z.string().min(8, "Password minimal 8 karakter."),
  setuju: z.literal(true, { error: "Centang persetujuan Syarat & Ketentuan dulu." }),
});

// 0812... / +62812... → 62812...
function rapikanWa(no: string) {
  const angka = no.replace(/\D/g, "");
  return angka.startsWith("0") ? `62${angka.slice(1)}` : angka;
}

export default function FormDaftar() {

  const [isi, setIsi] = useState({ nama: "", noWa: "", email: "", password: "", setuju: false });
  const [status, setStatus] = useState<"idle" | "loading" | "cek-email">("idle");
  const [galat, setGalat] = useState("");

  const ubah = (k: keyof typeof isi) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setIsi({ ...isi, [k]: k === "setuju" ? e.target.checked : e.target.value });

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse(isi);
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { data, error } = await createClient().auth.signUp({
      email: cek.data.email,
      password: cek.data.password,
      options: { data: { nama: cek.data.nama, no_wa: rapikanWa(cek.data.noWa) } },
    });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    if (data.user && data.user.identities?.length === 0) {
      setGalat("Email ini sudah terdaftar. Silakan masuk.");
      setStatus("idle");
      return;
    }

    if (!data.session) {
      setStatus("cek-email");
      return;
    }

    window.location.assign("/beranda");
  }

  if (status === "cek-email") {
    return (
      <div className="rounded-2xl bg-white p-6 text-center">
        <p className="font-judul text-lg font-bold">Cek email kamu</p>
        <p className="mt-2 text-sm text-redup">Kami mengirim link konfirmasi ke {isi.email}. Buka link itu, lalu masuk.</p>
        <Link href="/masuk" className="mt-4 inline-block font-semibold text-ungu-tua">
          Ke halaman masuk
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={kirim} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium">
        Nama lengkap
        <input value={isi.nama} onChange={ubah("nama")} autoComplete="name" placeholder="Contoh: Budi Hutagalung" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Nomor WhatsApp
        <input type="tel" value={isi.noWa} onChange={ubah("noWa")} autoComplete="tel" placeholder="081234567890" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <input type="email" value={isi.email} onChange={ubah("email")} autoComplete="email" placeholder="nama@email.com" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Password
        <input type="password" value={isi.password} onChange={ubah("password")} autoComplete="new-password" placeholder="Minimal 8 karakter" className={kolom} />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-redup">
        <input type="checkbox" checked={isi.setuju} onChange={ubah("setuju")} className="mt-0.5 h-5 w-5 accent-ungu" />
        <span>
          Saya setuju dengan{" "}
          <Link href="/syarat" target="_blank" className="font-semibold text-ungu-tua underline">
            Syarat &amp; Ketentuan
          </Link>{" "}
          dan{" "}
          <Link href="/privasi" target="_blank" className="font-semibold text-ungu-tua underline">
            Kebijakan Privasi
          </Link>{" "}
          Khaa Kos
        </span>
      </label>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status === "loading"} className="mt-2 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
        {status === "loading" ? "Membuat akun..." : "Buat akun"}
      </button>

      <p className="text-center text-sm text-redup">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-semibold text-ungu-tua">
          Masuk
        </Link>
      </p>
    </form>
  );
}