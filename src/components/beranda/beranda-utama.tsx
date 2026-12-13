import Link from "next/link";
import Logo from "@/components/merek/logo";
import TombolKeluar from "@/components/auth/tombol-keluar";
import AksiTagihan from "@/components/tagihan/aksi-tagihan";
import type { KosSaya } from "@/lib/data/kos";
import type { BarisTagihan } from "@/lib/data/tagihan";
import { inisial, namaBulan, rupiah, selisihHari, tanggalPendek } from "@/lib/format";

type Props = {
  namaPemilik: string;
  kos: KosSaya;
  hariIni: string;
  periode: string;
  baris: BarisTagihan[];
};

function linkWa(b: BarisTagihan, kos: string, periode: string) {
  if (!b.noWa) return null;
  const pesan = `Halo Kak ${b.nama}, ini pengingat dari ${kos}. Tagihan kamar ${b.kamar} bulan ${namaBulan(periode)} sebesar ${rupiah(b.jumlah)}, jatuh tempo ${tanggalPendek(b.jatuhTempo)}. Mohon dibayar ya, terima kasih.`;
  return `https://wa.me/${b.noWa}?text=${encodeURIComponent(pesan)}`;
}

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
    <div className="grid gap-5 pb-6">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs text-redup">Halo{namaPemilik ? `, ${namaPemilik}` : ""}</p>
          <h1 className="truncate font-judul text-xl font-bold">{kos.nama}</h1>
        </div>
        <TombolKeluar />
      </div>

      <div className="grid gap-2.5 rounded-[20px] bg-tinta p-5 text-white">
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
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Belum bayar</span>
          <span className="font-judul text-2xl font-bold text-orange-700">{belum.length} orang</span>
          <span className="text-xs text-redup">{rupiah(jumlah(belum))}</span>
        </div>
        <div className="grid gap-1.5 rounded-2xl border border-garis/60 bg-white p-4">
          <span className="text-xs text-redup">Kamar kosong</span>
          <span className="font-judul text-2xl font-bold">{kosong} kamar</span>
          <span className="text-xs text-redup">dari {kos.jumlahKamar} kamar</span>
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="font-judul text-[17px] font-bold">Belum bayar bulan ini</h2>
        <Link href="/penghuni/tambah" className="text-sm font-semibold text-ungu-tua">+ Penghuni</Link>
      </div>

      {belum.length === 0 ? (
        <p className="rounded-2xl bg-green-50 px-4 py-5 text-center text-sm font-medium text-green-800">
          Semua penghuni sudah lunas bulan ini.
        </p>
      ) : (
        <ul className="grid gap-2.5">
          {belum.map((b) => {
            const telat = selisihHari(b.jatuhTempo, hariIni);
            return (
              <li key={b.id} className="flex items-center gap-3 rounded-2xl border border-garis/60 bg-white p-3 pl-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ungu/10 text-sm font-semibold text-ungu-tua">
                  {inisial(b.nama)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{b.nama}</p>
                  <p className={`text-xs ${telat > 0 ? "text-red-700" : "text-redup"}`}>
                    Kamar {b.kamar} · {telat > 0 ? `telat ${telat} hari` : `jatuh tempo ${tanggalPendek(b.jatuhTempo)}`}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold">{rupiah(b.jumlah)}</p>
                </div>
                <AksiTagihan id={b.id} waLink={linkWa(b, kos.nama, periode)} />
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-2 flex justify-center">
        <Logo />
      </div>
    </div>
  );
}