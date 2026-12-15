import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import MenuBawah from "@/components/app/menu-bawah";
import TombolKembali from "@/components/app/tombol-kembali";
import TombolKeluar from "@/components/auth/tombol-keluar";
import FormProfil from "@/components/pengaturan/form-profil";
import FormDataKos from "@/components/pengaturan/form-data-kos";
import { getPengguna } from "@/lib/auth";
import { getKosSaya } from "@/lib/data/kos";

export const metadata: Metadata = { title: "Pengaturan · Khaa Kos" };

export default function PengaturanPage() {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md lg:max-w-5xl lg:px-10 lg:pt-10 px-5 pb-28 pt-6">
        <Suspense fallback={<Memuat />}>
          <IsiPengaturan />
        </Suspense>
      </main>
      <MenuBawah />
    </>
  );
}

async function IsiPengaturan() {
  const [pengguna, kos] = await Promise.all([getPengguna(), getKosSaya()]);
  if (!kos) redirect("/mulai");

  const gratis = kos.jumlahKamar <= 5;
  const waAdmin = process.env.NEXT_PUBLIC_WA_ADMIN;
  const pesanBantuan = encodeURIComponent(`Halo Khaa Works, saya ${pengguna.nama || pengguna.email} pemilik ${kos.nama}. Saya butuh bantuan soal Khaa Kos.`);

  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
      <div className="flex items-center gap-3 lg:col-span-2">
        <TombolKembali cadangan="/beranda" />
        <h1 className="font-judul text-[22px] font-bold">Pengaturan</h1>
      </div>

      <FormProfil email={pengguna.email} nama={pengguna.nama} noWa={pengguna.noWa} />
      <FormDataKos id={kos.id} nama={kos.nama} alamat={kos.alamat ?? ""} tempo={kos.tgl_jatuh_tempo ?? 0} />

      <Link href="/pengaturan/kamar" className="flex items-center justify-between rounded-2xl border border-garis/60 bg-white p-4">
        <span>
          <span className="block font-judul text-base font-bold">Nomor &amp; harga kamar</span>
          <span className="block text-xs text-redup">{kos.jumlahKamar} kamar · ubah harga atau hapus kamar</span>
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </Link>

      <div className="grid gap-1.5 rounded-2xl bg-tinta p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="font-judul text-base font-bold">{gratis ? "Paket gratis" : "Paket berbayar"}</span>
          <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-tinta">{kos.jumlahKamar} kamar</span>
        </div>
        <p className="text-sm text-lembut">
          {gratis
            ? "Gratis untuk kos sampai 5 kamar."
            : "Kos dengan lebih dari 5 kamar memakai paket berbayar. Hubungi Khaa Works untuk aktivasi."}
        </p>
      </div>

      {waAdmin && (
        <a href={`https://wa.me/${waAdmin}?text=${pesanBantuan}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-garis/60 bg-white p-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B7F45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" /></svg>
          <span>
            <span className="block text-sm font-semibold">Butuh bantuan?</span>
            <span className="block text-xs text-redup">Chat tim Khaa Works di WhatsApp</span>
          </span>
        </a>
      )}

      <div className="lg:hidden"><TombolKeluar /></div>
    </div>
  );
}