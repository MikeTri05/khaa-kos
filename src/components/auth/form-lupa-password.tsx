"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

export default function FormLupaPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "terkirim">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = z.email("Email tidak valid.").safeParse(email.trim());
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Email tidak valid.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient().auth.resetPasswordForEmail(cek.data);

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("terkirim");
  }

  if (status === "terkirim") {
    return (
      <div className="rounded-2xl bg-white p-6 text-center">
        <p className="font-judul text-lg font-bold">Cek email kamu</p>
        <p className="mt-2 text-sm leading-relaxed text-redup">
          Kalau {email.trim()} terdaftar, kami sudah mengirim link untuk mengatur password baru. Cek juga folder Spam.
        </p>
        <Link href="/masuk" className="mt-4 inline-block font-semibold text-ungu-tua">
          Ke halaman masuk
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={kirim} className="grid gap-4" noValidate>
      <p className="text-sm leading-relaxed text-redup">
        Masukkan email akunmu. Kami akan mengirim link untuk mengatur password baru.
      </p>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className={kolom} />
      </label>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status === "loading"} className="mt-2 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
        {status === "loading" ? "Mengirim..." : "Kirim link"}
      </button>

      <p className="text-center text-sm text-redup">
        Ingat password?{" "}
        <Link href="/masuk" className="font-semibold text-ungu-tua">
          Masuk
        </Link>
      </p>
    </form>
  );
}