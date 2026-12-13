import Link from "next/link";
import Logo from "@/components/merek/logo";
import TombolPengaturan from "@/components/app/tombol-pengaturan";
import AksiTagihan from "@/components/tagihan/aksi-tagihan";
import type { KosSaya } from "@/lib/data/kos";
import type { BarisTagihan } from "@/lib/data/tagihan";
import { inisial, namaBulan, rupiah, selisihHari, tanggalPendek } from "@/lib/format";
import { linkPengingat } from "@/lib/wa";

type Props = {
  namaPemilik: string;
  kos: KosSaya;
  hariIni: string;
  periode: string;
  baris: BarisTagihan[];
};

export default function BerandaUtama({ namaPemilik, kos, hariIni, periode, baris }: Props) {
  const lunas = baris.filter((b) => b.dibayarPada);
  const belum = baris.filter((b) => !b.dibayarPada);
  const jumlah = (xs: BarisTagihan[]) => xs.reduce((a, b) => a + b.jumlah, 0);
  const total = jumlah(baris);
  const masuk = jumlah(lunas);
  const persen = total ? Math.round((masuk / total) * 100) : 0;
  const kosong = kos.jumlahKamar - kos.jumlahPenghuni;
  const bulan = namaBulan(periode).split(" ")[0];

  return (
    <div className="grid gap-5 pb-6 lg:grid-cols-2 lg:gap-6">
      <div className="flex items-center justify-between gap-3 lg:col-span-2">
        <div className="min-w-0">
          <p className="truncate text-xs text-redup lg:text-sm">Halo{namaPemilik ? `, ${namaPemilik}` : ""}</p>
          <h1 className="truncate font-judul text-xl font-bold lg:text-3xl">{kos.nama}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/penghuni/tambah" className="hidden h-11 items-center rounded-xl bg-ungu px-4 text-sm font-semibold text-white hover:bg-ungu-tua lg:flex">
            + Tambah penghuni
          </Link>
          <span className="lg:hidden">
            <TombolPengaturan />
          </span>
        </div>
      </div>

      <div className="grid gap-2.5 rounded-[20px] bg-tinta p-5 text-white lg:p-6">
        <p className="text-sm text-lembut">Pemasukan {bulan}</p>
        <p className="font-judul text-[34px] font-bold leading-none text-lime">{rupiah(masuk)}</p>
        <p className="text-sm text-lembut">dari total tagihan {rupiah(total)}</p>
        <div className="h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-lime" style={{ width: `${persen}%` }} />
        </div>
        <p className="text-xs text-lembut">
          {lunas.length} dari {baris.length} penghuni sudah lunas
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/tagihan" className="grid content-start gap-1.5 rounded-2xl border border-garis/60 bg-white p-4 lg:p-5">
          <span className="text-xs text-redup">Belum bayar</span>
          <span className="font-judul text-2xl font-bold text-orange-700">{belum.length} orang</span>
          <span className="text-xs text-redup">{rupiah(jumlah(belum))}</span>
        </Link>
        <Link href="/kamar" className="grid content-start gap-1.5 rounded-2xl border border-garis/60 bg-white p-4 lg:p-5">
          <span className="text-xs text-redup">Kamar kosong</span>
          <span className="font-judul text-2xl font-bold">{kosong} kamar</span>
          <span className="text-xs text-redup">dari {kos.jumlahKamar} kamar</span>
        </Link>
      </div>

      <div className="flex items-baseline justify-between lg:col-span-2">
        <h2 className="font-judul text-[17px] font-bold lg:text-xl">Belum bayar bulan ini</h2>
        <Link href="/penghuni/tambah" className="text-sm font-semibold text-ungu-tua lg:hidden">+ Penghuni</Link>
      </div>

      {belum.length === 0 ? (
        <p className="rounded-2xl bg-green-50 px-4 py-5 text-center text-sm font-medium text-green-800 lg:col-span-2">
          Semua penghuni sudah lunas bulan ini.
        </p>
      ) : (
        <ul className="grid gap-2.5 lg:col-span-2 lg:grid-cols-2 lg:gap-3">
          {belum.map((b) => {
            const telat = selisihHari(b.jatuhTempo, hariIni);
            return (
              <li key={b.id} className="flex items-center gap-3 rounded-2xl border border-garis/60 bg-white p-3 pl-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ungu/10 text-sm font-semibold text-ungu-tua">
                  {inisial(b.nama)}
                </span>
                <Link href={`/penghuni/${b.penghuniId}`} className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{b.nama}</span>
                  <span className={`block text-xs ${telat > 0 ? "text-red-700" : "text-redup"}`}>
                    Kamar {b.kamar} · {telat > 0 ? `telat ${telat} hari` : `jatuh tempo ${tanggalPendek(b.jatuhTempo)}`}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold">{rupiah(b.jumlah)}</span>
                </Link>
                <AksiTagihan
                  id={b.id}
                  waLink={linkPengingat({ noWa: b.noWa, nama: b.nama, kos: kos.nama, kamar: b.kamar, periode, jumlah: b.jumlah, jatuhTempo: b.jatuhTempo })}
                />
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-2 flex justify-center lg:hidden">
        <Logo />
      </div>
    </div>
  );
}