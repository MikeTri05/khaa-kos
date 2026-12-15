import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/merek/logo";
import { linkAdmin } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Khaa Kos · Kelola kos dari HP",
  description:
    "Catat kamar dan penghuni, tagihan bulanan dibuat otomatis, ingatkan penghuni lewat WhatsApp. Gratis sampai 5 kamar.",
};

type Status = "lunas" | "belum" | "telat" | "kosong";

// Contoh isi kos untuk gambar gedung di bagian atas
const KAMAR: { nomor: string; nama?: string; status: Status }[] = [
  { nomor: "01", nama: "Rina", status: "lunas" },
  { nomor: "02", nama: "Budi", status: "lunas" },
  { nomor: "03", nama: "Sari", status: "telat" },
  { nomor: "04", nama: "Dimas", status: "lunas" },
  { nomor: "05", status: "kosong" },
  { nomor: "06", nama: "Yanti", status: "belum" },
  { nomor: "07", nama: "Andi", status: "lunas" },
  { nomor: "08", nama: "Fitri", status: "lunas" },
  { nomor: "09", nama: "Tigor", status: "belum" },
  { nomor: "10", nama: "Maria", status: "lunas" },
  { nomor: "11", nama: "Kevin", status: "lunas" },
  { nomor: "12", nama: "Lia", status: "belum" },
];

const GAYA: Record<Status, string> = {
  lunas: "border-lime bg-lime text-tinta",
  belum: "border-ungu bg-ungu text-white",
  telat: "border-bata bg-bata text-tinta",
  kosong: "border-dashed border-white/25 text-white/45",
};

const LABEL: Record<Status, string> = {
  lunas: "Lunas",
  belum: "Belum",
  telat: "Telat",
  kosong: "Kosong",
};

const SEBULAN = [
  {
    kapan: "Tanggal 1",
    judul: "Tagihan dibuat sendiri",
    isi: "Setiap penghuni langsung punya tagihan bulan ini, sesuai harga kamarnya.",
    titik: "bg-ungu",
  },
  {
    kapan: "Tanggal 10",
    judul: "Jatuh tempo",
    isi: "Beranda menunjukkan siapa yang belum bayar. Yang lewat jatuh tempo ditandai telat.",
    titik: "bg-bata",
  },
  {
    kapan: "Tanggal 12",
    judul: "Ingatkan lewat WhatsApp",
    isi: "Tekan Ingatkan, pesannya sudah tertulis. Kamu tinggal kirim.",
    titik: "bg-ungu",
  },
  {
    kapan: "Saat uang masuk",
    judul: "Tandai lunas",
    isi: "Pilih tunai atau transfer. Pemasukan bulan ini langsung bertambah.",
    titik: "bg-lime",
  },
];

export default function HalamanDepan() {
  const linkWa = linkAdmin("Halo Khaa Works, saya mau pakai Khaa Kos untuk lebih dari 5 kamar.");

  return (
    <main className="min-h-dvh bg-latar text-tinta">
      {/* Bagian atas */}
      <section className="bg-tinta text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-6 lg:px-10 lg:pb-24">
          <header className="flex items-center justify-between">
            <Logo terang />
            <Link
              href="/masuk"
              className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Masuk
            </Link>
          </header>

          <div className="mt-14 grid items-center gap-14 lg:mt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <div>
              <h1 className="max-w-xl font-judul text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                Lihat sekilas, kamar mana yang sudah bayar.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-lembut">
                Khaa Kos mencatat kamar dan penghuni, membuat tagihan setiap bulan, dan menyiapkan pesan WhatsApp
                untuk yang belum bayar.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/daftar"
                  className="rounded-xl bg-lime px-7 py-3.5 font-semibold text-tinta hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Coba gratis
                </Link>
                <a href="#sebulan" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  Lihat cara kerjanya
                </a>
              </div>
              <p className="mt-5 text-sm text-lembut">Gratis untuk kos sampai 5 kamar.</p>
            </div>

            <GedungKos />
          </div>
        </div>
      </section>

      {/* Satu bulan bersama Khaa Kos */}
      <section id="sebulan" className="scroll-mt-6">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-10 lg:py-28">
          <div>
            <h2 className="max-w-md font-judul text-3xl font-bold leading-tight tracking-[-0.02em] lg:text-[2.75rem]">
              Satu bulan bersama Khaa Kos
            </h2>
            <ol className="mt-12 ml-2 border-l-2 border-garis pl-8">
              {SEBULAN.map((s) => (
                <li key={s.judul} className="relative pb-10 last:pb-0">
                  <span className={`absolute -left-[41px] top-0.5 h-4 w-4 rounded-full ring-4 ring-latar ${s.titik}`} />
                  <p className="text-sm font-semibold text-redup">{s.kapan}</p>
                  <h3 className="mt-1 font-judul text-xl font-bold">{s.judul}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-redup">{s.isi}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm text-redup">Tanggal jatuh tempo bisa kamu atur sendiri.</p>
          </div>

          <ContohPesan />
        </div>
      </section>

      {/* Harga */}
      <section id="harga" className="border-y border-garis bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-10 lg:py-28">
          <h2 className="font-judul text-3xl font-bold tracking-[-0.02em] lg:text-[2.75rem]">Harga</h2>
          <div className="mt-10 grid overflow-hidden rounded-3xl border border-garis lg:grid-cols-2">
            <div className="p-7 sm:p-10">
              <p className="font-semibold">Gratis</p>
              <p className="mt-3 font-judul text-5xl font-bold tracking-[-0.02em]">Rp0</p>
              <p className="mt-2 text-redup">Untuk kos sampai 5 kamar.</p>
              <ul className="mt-7 grid gap-2.5">
                <Centang>Tagihan bulanan dibuat otomatis</Centang>
                <Centang>Pengingat lewat WhatsApp</Centang>
                <Centang>Bisa dibuka dari HP dan laptop</Centang>
              </ul>
              <Link
                href="/daftar"
                className="mt-9 block rounded-xl bg-ungu px-6 py-3.5 text-center font-semibold text-white hover:bg-ungu-tua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ungu"
              >
                Coba gratis
              </Link>
            </div>

            <div className="bg-tinta p-7 text-white sm:p-10">
              <p className="font-semibold">Lebih dari 5 kamar</p>
              <p className="mt-3 font-judul text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                Kita atur bersama
              </p>
              <p className="mt-3 max-w-sm leading-relaxed text-lembut">
                Harga menyesuaikan jumlah kamar. Ceritakan kosmu lewat WhatsApp, kami siapkan paketnya.
              </p>
              <a
                href={linkWa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 block rounded-xl bg-lime px-6 py-3.5 text-center font-semibold text-tinta hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                Chat lewat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Penutup */}
      <footer>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-redup sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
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

// Gedung kos: setiap jendela adalah satu kamar, warnanya menunjukkan status bayar
function GedungKos() {
  const lunas = KAMAR.filter((k) => k.status === "lunas").length;
  let urutan = 0;

  return (
    <figure className="mx-auto w-full max-w-[26rem]">
      <p className="sr-only">
        Contoh kos dengan {KAMAR.length} kamar: {lunas} sudah lunas, sisanya belum bayar, telat, atau kosong.
      </p>

      <div aria-hidden="true">
        <div className="relative z-10 mx-auto w-max rounded-md bg-white px-5 py-1.5 font-judul text-sm font-bold text-tinta">
          Kos Melati
        </div>
        <div className="-mt-3 rounded-t-[1.75rem] border border-white/10 bg-white/[0.04] px-3 pb-0 pt-7 sm:px-5">
          <ul className="grid grid-cols-4 gap-2 sm:gap-3">
            {KAMAR.map((k) => {
              const nyala = k.status !== "kosong";
              const jeda = nyala ? 350 + urutan++ * 120 : 0;
              return (
                <li
                  key={k.nomor}
                  className={`flex aspect-[4/5] flex-col justify-between rounded-lg border p-2 sm:p-2.5 ${GAYA[k.status]} ${nyala ? "jendela-nyala" : ""}`}
                  style={nyala ? { animationDelay: `${jeda}ms` } : undefined}
                >
                  <span className="font-judul text-lg font-bold leading-none sm:text-xl">{k.nomor}</span>
                  <span className="text-[10.5px] leading-tight sm:text-xs">
                    <span className="block truncate font-semibold">{k.nama ?? " "}</span>
                    {LABEL[k.status]}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-end justify-center gap-3">
            <div className="h-9 w-16 rounded-t-md border border-b-0 border-white/10 bg-white/[0.06]" />
            <div className="relative h-16 w-14 rounded-t-[1.75rem] border border-b-0 border-white/15 bg-white/[0.08]">
              <span className="absolute right-2.5 top-1/2 h-1.5 w-1.5 rounded-full bg-lime" />
            </div>
            <div className="h-9 w-16 rounded-t-md border border-b-0 border-white/10 bg-white/[0.06]" />
          </div>
        </div>
        <div className="h-2 rounded-b-md bg-white/15" />
      </div>

      <figcaption className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-lembut">
        <Tanda warna="bg-lime">Lunas</Tanda>
        <Tanda warna="bg-ungu">Belum bayar</Tanda>
        <Tanda warna="bg-bata">Telat</Tanda>
        <Tanda warna="border border-dashed border-white/40">Kosong</Tanda>
      </figcaption>
    </figure>
  );
}

function Tanda({ warna, children }: { warna: string; children: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-3 w-3 rounded-sm ${warna}`} />
      {children}
    </span>
  );
}

// Contoh pesan pengingat seperti yang muncul di WhatsApp pemilik kos
function ContohPesan() {
  return (
    <figure className="self-start lg:sticky lg:top-10">
      <div className="overflow-hidden rounded-[2rem] border border-garis bg-white shadow-[0_30px_60px_-35px_rgba(20,18,36,0.45)]">
        <div className="flex items-center gap-3 bg-tinta px-5 py-4 text-white">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-bata font-judul font-bold text-tinta">S</span>
          <div>
            <p className="font-semibold leading-tight">Sari</p>
            <p className="text-xs text-lembut">Kamar 03</p>
          </div>
        </div>

        <div className="grid gap-3 bg-[#efeae2] px-4 py-8 sm:px-6">
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-3 text-[15px] leading-relaxed shadow-sm">
            Halo Kak Sari, ini pengingat dari Kos Melati. Tagihan kamar 03 sebesar Rp850.000, jatuh tempo tanggal 10.
            Mohon dibayar ya, terima kasih.
            <span className="mt-1 block text-right text-[11px] text-redup">09.12 ✓✓</span>
          </div>
          <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[15px] leading-relaxed shadow-sm">
            Siap kak, sore ini saya transfer 🙏
            <span className="mt-1 block text-right text-[11px] text-redup">09.40</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-redup">
        Contoh pengingat. Pesan dikirim dari WhatsApp milikmu sendiri.
      </figcaption>
    </figure>
  );
}

function Centang({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-ungu" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {children}
    </li>
  );
}