"use client";

import { titipPesan } from "@/lib/notifikasi";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { pesanGalat } from "@/lib/pesan-galat";
import { linkAdmin } from "@/lib/wa";

const kolom =
  "h-12 w-full rounded-xl border border-garis bg-white px-4 text-[15px] outline-none focus:border-ungu focus:ring-2 focus:ring-ungu/20";

const skema = z.object({
  nama: z.string().trim().min(1, "Nama kos wajib diisi.").max(80, "Nama kos terlalu panjang."),
  alamat: z.string().trim().max(200, "Alamat terlalu panjang."),
  jumlah: z.number().int().min(1, "Minimal 1 kamar.").max(100, "Maksimal 100 kamar."),
  harga: z.number().int().min(1, "Isi harga sewa per bulan.").max(100_000_000, "Harga terlalu besar."),
  tempo: z.number().int().min(0).max(28),
});

const PILIHAN_TEMPO = [
  { nilai: 0, label: "Ikuti tanggal masuk penghuni" },
  { nilai: 1, label: "Setiap tanggal 1" },
  { nilai: 5, label: "Setiap tanggal 5" },
  { nilai: 10, label: "Setiap tanggal 10" },
  { nilai: 15, label: "Setiap tanggal 15" },
  { nilai: 20, label: "Setiap tanggal 20" },
  { nilai: 25, label: "Setiap tanggal 25" },
];

export default function FormKos() {
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [jumlah, setJumlah] = useState(5);
  const [harga, setHarga] = useState("");
  const [tempo, setTempo] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [galat, setGalat] = useState("");

  const angkaHarga = Number(harga.replace(/\D/g, "")) || 0;
  const gratis = jumlah <= 5;

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGalat("");

    const cek = skema.safeParse({ nama, alamat, jumlah, harga: angkaHarga, tempo });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Periksa lagi isian kamu.");
      return;
    }

    setStatus("loading");
    const { error } = await createClient().rpc("daftarkan_kos", {
      p_nama: cek.data.nama,
      p_alamat: cek.data.alamat,
      p_jumlah_kamar: cek.data.jumlah,
      p_harga: cek.data.harga,
      p_tgl_jatuh_tempo: cek.data.tempo === 0 ? null : cek.data.tempo,
    });

    if (error) {
      setGalat(pesanGalat(error.message));
      setStatus("idle");
      return;
    }

    setStatus("sukses");
    titipPesan("Kos kamu sudah terdaftar");
    window.location.assign("/beranda");
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Link href="/beranda" aria-label="Kembali" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-garis bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </Link>
        <div className="flex-1">
          <p className="mb-1.5 text-xs text-redup">Langkah 1 dari 2</p>
          <div className="h-1.5 overflow-hidden rounded-full bg-garis"><div className="h-full w-1/2 bg-ungu" /></div>
        </div>
      </div>

      <div>
        <h1 className="font-judul text-2xl font-bold">Daftarkan kos kamu</h1>
        <p className="mt-1.5 text-sm text-redup">Kamar dibuat otomatis. Harga per kamar bisa diubah nanti.</p>
      </div>

      <form onSubmit={kirim} className="grid gap-4" noValidate>
        <label className="grid gap-1.5 text-sm font-medium">
          Nama kos
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Contoh: Kos Melati" className={kolom} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Alamat <span className="font-normal text-redup">(opsional)</span>
          <input value={alamat} onChange={(e) => setAlamat(e.target.value)} placeholder="Jalan, kecamatan, kota" className={kolom} />
        </label>

        <div className="grid gap-1.5">
          <span className="text-sm font-medium">Jumlah kamar</span>
          <div className="flex h-12 items-center justify-between rounded-xl border border-garis bg-white px-1.5">
            <button type="button" aria-label="Kurangi kamar" onClick={() => setJumlah(Math.max(1, jumlah - 1))} className="h-9 w-9 rounded-lg bg-latar text-lg font-semibold">−</button>
            <span className="font-judul text-lg font-bold">{jumlah} kamar</span>
            <button type="button" aria-label="Tambah kamar" onClick={() => setJumlah(Math.min(100, jumlah + 1))} className="h-9 w-9 rounded-lg bg-tinta text-lg font-semibold text-lime">+</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1.5 text-sm font-medium">
            Sewa per bulan
            <div className="flex h-12 items-center rounded-xl border border-garis bg-white px-3 focus-within:border-ungu focus-within:ring-2 focus-within:ring-ungu/20">
              <span className="text-redup">Rp</span>
              <input inputMode="numeric" value={angkaHarga ? angkaHarga.toLocaleString("id-ID") : ""} onChange={(e) => setHarga(e.target.value)} placeholder="850.000" className="min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none" />
            </div>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Jatuh tempo
            <select value={tempo} onChange={(e) => setTempo(Number(e.target.value))} className={`${kolom} px-3`}>
              {PILIHAN_TEMPO.map((p) => (
                <option key={p.nilai} value={p.nilai}>{p.label}</option>
              ))}
            </select>
          </label>
        </div>

        {gratis ? (
          <p className="rounded-xl bg-green-50 px-4 py-3 text-sm leading-relaxed text-green-800">
            Kos dengan {jumlah} kamar masuk paket gratis.
          </p>
        ) : (
          <p className="rounded-xl bg-ungu/10 px-4 py-3 text-sm leading-relaxed text-ungu-tua">
            Paket gratis maksimal 5 kamar. Mulai dengan 5 kamar dulu, atau{" "}
            <a
              href={linkAdmin(`Halo Khaa Works, saya mau daftarkan kos dengan ${jumlah} kamar di Khaa Kos.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              hubungi kami lewat WhatsApp
            </a>{" "}
            untuk lebih dari 5 kamar.
          </p>
        )}

        {galat && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{galat}</p>}

        <button type="submit" disabled={status !== "idle"} className="mt-1 h-[52px] rounded-2xl bg-ungu text-[15px] font-semibold text-white transition hover:bg-ungu-tua disabled:opacity-60">
          {status === "loading" ? "Menyimpan..." : status === "sukses" ? "Tersimpan, mengalihkan..." : "Simpan kos"}
        </button>
      </form>
    </div>
  );
}