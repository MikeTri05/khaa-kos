"use client";

import { useEffect } from "react";
import Link from "next/link";
import LayarPesan from "@/components/merek/layar-pesan";

// Tampil kalau sebuah halaman gagal dimuat (misalnya koneksi terputus)
export default function HalamanGagal({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <LayarPesan
      sorot="!"
      warnaSorot="bg-white"
      judul="Halaman gagal dimuat"
      isi="Biasanya karena koneksi internet terputus sebentar. Periksa koneksimu, lalu muat ulang halaman."
    >
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-xl bg-lime px-6 py-3 font-semibold text-tinta hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        Muat ulang
      </button>
      <Link href="/" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
        Ke halaman utama
      </Link>
    </LayarPesan>
  );
}