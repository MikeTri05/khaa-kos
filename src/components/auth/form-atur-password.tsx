"use client";

import { titipPesan } from "@/lib/notifikasi";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z
  .object({
    password: z.string().min(8, "Password minimal 8 karakter."),
    ulangi: z.string(),
  })
  .refine((d) => d.password === d.ulangi, { message: "Kedua password tidak sama." });

export default function FormAturPassword() {
  const [password, setPassword] = useState("");
  const [ulangi, setUlangi] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ password, ulangi });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient().auth.updateUser({ password: cek.data.password });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    titipPesan("Password baru disimpan");
    window.location.assign("/beranda");
  }

  return (
    <form onSubmit={kirim} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium">
        Password baru
        <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 8 karakter" className={kolom} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Ulangi password baru
        <input type="password" autoComplete="new-password" value={ulangi} onChange={(e) => setUlangi(e.target.value)} placeholder="Ketik sekali lagi" className={kolom} />
      </label>

      {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

      <button type="submit" disabled={status !== "idle"} className="mt-2 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
        {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan, mengalihkan..." : "Simpan password"}
      </button>
    </form>
  );
}