import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/merek/logo";

export const metadata: Metadata = {
  title: "Khaa Kos · Kelola kos dari HP",
  description:
    "Catat kamar dan penghuni, tagihan bulanan dibuat otomatis, ingatkan penghuni lewat WhatsApp. Gratis sampai 5 kamar.",
};

const PESAN_WA = "Halo Khaa Works, saya mau pakai Khaa Kos untuk lebih dari 5 kamar.";
const LINK_WA = `https://wa.me/${process.env.NEXT_PUBLIC_WA_ADMIN ?? ""}?text=${encodeURIComponent(PESAN_WA)}`;

const FITUR = [
  {
    judul: "Kamar dan penghuni rapi",
    isi: "Lihat kamar mana yang terisi dan kosong, lengkap dengan data penghuninya.",
  },
  {
    judul: "Tagihan dibuat otomatis",
    isi: "Setiap bulan tagihan muncul sendiri sesuai harga kamar dan tanggal jatuh tempo.",
  },
  {
    judul: "Ingatkan lewat WhatsApp",
    isi: "Satu ketukan untuk mengirim pengingat sopan ke penghuni yang belum bayar.",
  },
  {
    judul: "Dari HP atau laptop",
    isi: "Tampilan menyesuaikan layar. Cukup buka lewat browser.",
  },
];

const LANGKAH = [
  { judul: "Daftar akun", isi: "Isi nama, nomor WhatsApp, email, dan kata sandi." },
  { judul: "Isi data kos", isi: "Nama kos, jumlah kamar, harga sewa, dan tanggal jatuh tempo." },
  { judul: "Tambah penghuni", isi: "Tagihan bulan berjalan langsung siap dipantau dari beranda." },
];

const CONTOH = [
  { nama: "Rina", kamar: "03", status: "Telat 4 hari", telat: true },
  { nama: "Budi", kamar: "05", status: "3 hari lagi", telat: false },
];

export default function HalamanDepan() {
  return (
    <main className="min-h-dvh bg-latar text-tinta">
      {/* Bagian atas */}
      <section className="bg-tinta text-white">
        <div className="mx-auto max-w-5xl px-5 pb-14 pt-6 lg:px-10 lg:pb-20">
          <header className="flex items-center justify-between">
            <Logo terang />
            <Link
              href="/masuk"
              className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/10"
            >
              Masuk
            </Link>
          </header>

          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-2">
            <div>
              <p className="inline-block rounded-full bg-lime px-3 py-1 text-xs font-bold text-tinta">
                Gratis sampai 5 kamar
              </p>
              <h1 className="mt-4 font-judul text-4xl font-bold leading-tight lg:text-5xl">
                Kelola kos dari HP, tagihan beres tiap bulan.
              </h1>
              <p className="mt-4 text-base text-lembut lg:text-lg">
                Catat kamar dan penghuni, biarkan tagihan bulanan dibuat otomatis, lalu ingatkan yang
                belum bayar lewat WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/daftar"
                  className="rounded-xl bg-lime px-6 py-3 font-semibold text-tinta hover:brightness-95"
                >
                  Coba gratis
                </Link>
                <a
                  href="#cara-kerja"
                  className="rounded-xl px-6 py-3 font-semibold ring-1 ring-white/20 hover:bg-white/10"
                >
                  Lihat cara kerja
                </a>
              </div>
            </div>

            <ContohTampilan />
          </div>
        </div>
      </section>

      {/* Fitur */}
      <section className="mx-auto max-w-5xl px-5 py-14 lg:px-10 lg:py-20">
        <h2 className="font-judul text-2xl font-bold lg:text-3xl">Yang bisa kamu lakukan</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FITUR.map((f, i) => (
            <div key={f.judul} className="rounded-2xl border border-garis bg-white p-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-tinta font-judul text-sm font-bold text-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-semibold">{f.judul}</h3>
              <p className="mt-1 text-sm text-redup">{f.isi}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cara kerja */}
      <section id="cara-kerja" className="scroll-mt-6 border-y border-garis bg-white">
        <div className="mx-auto max-w-5xl px-5 py-14 lg:px-10 lg:py-20">
          <h2 className="font-judul text-2xl font-bold lg:text-3xl">Mulai dalam 3 langkah</h2>
          <ol className="mt-8 grid gap-6 lg:grid-cols-3">
            {LANGKAH.map((l, i) => (
              <li key={l.judul} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ungu font-judul font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{l.judul}</h3>
                  <p className="mt-1 text-sm text-redup">{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Harga */}
      <section id="harga" className="mx-auto max-w-5xl px-5 py-14 lg:px-10 lg:py-20">
        <h2 className="font-judul text-2xl font-bold lg:text-3xl">Harga</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-garis bg-white p-6">
            <p className="font-semibold">Gratis</p>
            <p className="mt-2 font-judul text-3xl font-bold">
              Rp0 <span className="text-base font-normal text-redup">/ bulan</span>
            </p>
            <p className="mt-1 text-sm text-redup">Untuk kos sampai 5 kamar.</p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>✓ Data kamar dan penghuni</li>
              <li>✓ Tagihan bulanan otomatis</li>
              <li>✓ Pengingat lewat WhatsApp</li>
            </ul>
            <Link
              href="/daftar"
              className="mt-6 block rounded-xl bg-ungu px-6 py-3 text-center font-semibold text-white hover:bg-ungu-tua"
            >
              Coba gratis
            </Link>
          </div>

          <div className="rounded-2xl bg-tinta p-6 text-white">
            <p className="font-semibold">Lebih dari 5 kamar</p>
            <p className="mt-2 font-judul text-3xl font-bold text-lime">Hubungi kami</p>
            <p className="mt-1 text-sm text-lembut">
              Ceritakan kebutuhan kosmu, kami bantu siapkan paket yang pas.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>✓ Semua fitur paket gratis</li>
              <li>✓ Jumlah kamar lebih banyak</li>
              <li>✓ Dibantu langsung oleh tim Khaa Works</li>
            </ul>
            <a
              href={LINK_WA}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-xl bg-lime px-6 py-3 text-center font-semibold text-tinta hover:brightness-95"
            >
              Chat lewat WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Penutup */}
      <footer className="border-t border-garis bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-redup sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <p>© 2026 Khaa Works</p>
            <Link href="/syarat" className="hover:text-ungu">Syarat &amp; Ketentuan</Link>
            <Link href="/privasi" className="hover:text-ungu">Kebijakan Privasi</Link>
          </div>
          <a href="https://khaaworks.com" className="font-semibold text-tinta hover:text-ungu">
            khaaworks.com
          </a>
        </div>
      </footer>
    </main>
  );
}

// Gambaran kecil tampilan beranda, hanya hiasan (angka contoh)
function ContohTampilan() {
  return (
    <div
      className="mx-auto w-full max-w-sm rounded-3xl bg-white p-5 text-tinta shadow-2xl"
      aria-hidden="true"
    >
      <p className="text-xs font-semibold text-redup">Contoh tampilan</p>
      <div className="mt-3 rounded-2xl bg-ungu p-4 text-white">
        <p className="text-sm text-white/80">Pemasukan bulan ini</p>
        <p className="mt-1 font-judul text-2xl font-bold">Rp1.700.000</p>
        <p className="text-sm text-white/80">dari Rp2.550.000</p>
        <div className="mt-3 h-2 rounded-full bg-white/20">
          <div className="h-2 w-2/3 rounded-full bg-lime" />
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold">Belum bayar</p>
      <ul className="mt-2 space-y-2">
        {CONTOH.map((c) => (
          <li
            key={c.nama}
            className="flex items-center justify-between rounded-xl border border-garis px-3 py-2"
          >
            <div>
              <p className="text-sm font-semibold">{c.nama}</p>
              <p className="text-xs text-redup">Kamar {c.kamar}</p>
            </div>
            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${
                c.telat ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700"
              }`}
            >
              {c.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}