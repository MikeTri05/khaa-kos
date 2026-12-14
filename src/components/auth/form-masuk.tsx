"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

export default function FormMasuk() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setGalat("");

    const { error } = await createClient().auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    window.location.assign("/beranda");
  }

  return (
    <form onSubmit={kirim} className="grid gap-4">
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Password
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 8 karakter" className={kolom} />
      </label>
      <Link href="/lupa-password" className="-mt-2 justify-self-end text-sm font-semibold text-ungu-tua">
        Lupa password?
      </Link>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status !== "idle"} className="mt-2 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
        {status === "loading" ? "Memeriksa..." : status === "sukses" ? "Berhasil, mengalihkan..." : "Masuk"}
      </button>

      <p className="text-center text-sm text-redup">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-semibold text-ungu-tua">
          Daftar gratis
        </Link>
      </p>
    </form>
  );
}