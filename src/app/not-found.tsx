import type { Metadata } from "next";
import Link from "next/link";
import LayarPesan from "@/components/merek/layar-pesan";

export const metadata: Metadata = { title: "Halaman tidak ditemukan · Khaa Kos" };

export default function TidakDitemukan() {
  return (
    <LayarPesan
      sorot="404"
      warnaSorot="bg-bata"
      judul="Kamar ini tidak ada"
      isi="Alamat yang kamu buka tidak ditemukan. Mungkin ada salah ketik, atau halamannya sudah dipindah."
    >
      <Link
        href="/"
        className="rounded-xl bg-lime px-6 py-3 font-semibold text-tinta hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        Ke halaman utama
      </Link>
    </LayarPesan>
  );
}