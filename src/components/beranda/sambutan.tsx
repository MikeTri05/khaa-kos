import Link from "next/link";
import Logo from "@/components/merek/logo";
import TombolKeluar from "@/components/auth/tombol-keluar";

const langkah = [
  { judul: "Daftarkan kos", isi: "Nama kos, jumlah kamar, dan harga sewa" },
  { judul: "Tambah penghuni", isi: "Nama, nomor WhatsApp, kamar, dan tanggal masuk" },
  { judul: "Tagihan dibuat otomatis", isi: "Setiap bulan, tinggal tandai lunas atau ingatkan" },
];

export default function Sambutan({ nama }: { nama: string }) {
  return (
    <div className="flex min-h-[calc(100dvh-3rem)] flex-col gap-6">
      <div className="flex items-center justify-between">
        <Logo />
        <TombolKeluar />
      </div>

      <div>
        <p className="text-sm text-redup">Halo{nama ? `, ${nama}` : ""}. Akunmu sudah jadi.</p>
        <h1 className="mt-2 font-judul text-[28px] font-bold leading-tight">Belum ada kos yang terdaftar</h1>
        <p className="mt-2 text-sm leading-relaxed text-redup">
          Daftarkan kos kamu dulu. Cukup 2 menit, lalu kamu bisa mulai mencatat penghuni dan tagihan.
        </p>
      </div>

      <ol className="grid gap-4">
        {langkah.map((l, i) => (
          <li key={l.judul} className="flex items-start gap-3">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${i === 0 ? "bg-tinta text-lime" : "bg-garis/60"}`}>
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold">{l.judul}</p>
              <p className="mt-0.5 text-sm text-redup">{l.isi}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-auto grid gap-2.5">
        <Link href="/mulai" className="flex h-[52px] items-center justify-center rounded-2xl bg-ungu text-[15px] font-semibold text-white hover:bg-ungu-tua">
          Daftarkan kos sekarang
        </Link>
        <p className="text-center text-xs text-redup">Gratis untuk kos sampai 5 kamar</p>
      </div>
    </div>
  );
}