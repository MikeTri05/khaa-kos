import Memuat from "@/components/app/memuat";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import MenuBawah from "@/components/app/menu-bawah";
import AksiTagihan from "@/components/tagihan/aksi-tagihan";
import TandaiKeluar from "@/components/penghuni/tandai-keluar";
import { getKosSaya } from "@/lib/data/kos";
import { getDetailPenghuni } from "@/lib/data/penghuni";
import { awalBulan, inisial, namaBulan, rupiah, selisihHari, tanggalPanjang, tanggalPendek } from "@/lib/format";
import { statusBayar } from "@/lib/status";
import { linkPengingat, waTampil } from "@/lib/wa";
import TombolKembali from "@/components/app/tombol-kembali";

export const metadata: Metadata = { title: "Detail penghuni · Khaa Kos" };

type Props = { params: Promise<{ id: string }> };

export default function DetailPenghuniPage({ params }: Props) {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md lg:max-w-xl lg:pt-10 px-5 pb-28 pt-6">
        <Suspense fallback={<Memuat />}>
          <IsiDetail params={params} />
        </Suspense>
      </main>
      <MenuBawah />
    </>
  );
}

async function IsiDetail({ params }: Props) {
  const { id } = await params;
  const [kos, d] = await Promise.all([getKosSaya(), getDetailPenghuni(id)]);
  if (!kos) redirect("/mulai");
  if (!d) notFound();

  const periode = awalBulan(d.hariIni);
  const ini = d.tagihan.find((t) => t.periode === periode);
  const status = statusBayar(ini, d.hariIni);
  const bulan = namaBulan(periode).split(" ")[0];
  const aktif = !d.tanggal_keluar;

  return (
    <div className="grid gap-4">
      <TombolKembali cadangan="/penghuni" />
      <div className="flex items-center gap-3.5">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ungu/10 text-lg font-semibold text-ungu-tua">{inisial(d.nama)}</span>
        <div className="min-w-0">
          <h1 className="truncate font-judul text-[22px] font-bold">{d.nama}</h1>
          <p className="text-sm text-redup">
            Kamar {d.kamar?.nomor ?? "-"} · {rupiah(d.kamar?.harga ?? 0)} / bulan
          </p>
        </div>
      </div>

      {!aktif && (
        <p className="rounded-2xl bg-latar px-4 py-3 text-sm font-medium text-redup">
          Sudah keluar sejak {tanggalPanjang(d.tanggal_keluar as string)}
        </p>
      )}

      {ini && status !== "lunas" && (
        <div className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${status === "telat" ? "bg-red-50" : "bg-orange-50"}`}>
          <div>
            <p className={`text-sm font-semibold ${status === "telat" ? "text-red-700" : "text-orange-800"}`}>
              Tagihan {bulan} belum dibayar
            </p>
            <p className="mt-0.5 text-xs text-redup">
              {rupiah(ini.jumlah)} · {status === "telat" ? `telat ${selisihHari(ini.jatuh_tempo, d.hariIni)} hari` : `jatuh tempo ${tanggalPendek(ini.jatuh_tempo)}`}
            </p>
          </div>
          <AksiTagihan
            id={ini.id}
            waLink={linkPengingat({ noWa: d.no_wa, nama: d.nama, kos: kos.nama, kamar: d.kamar?.nomor ?? "-", periode, jumlah: ini.jumlah, jatuhTempo: ini.jatuh_tempo })}
          />
        </div>
      )}
      {ini && status === "lunas" && (
        <p className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          Tagihan {bulan} lunas · {ini.metode === "transfer" ? "transfer" : "tunai"}, {tanggalPendek(ini.dibayar_pada as string)}
        </p>
      )}

      <dl className="rounded-2xl border border-garis/60 bg-white px-4 text-sm">
        <div className="flex justify-between gap-3 border-b border-garis/40 py-3">
          <dt className="text-redup">WhatsApp</dt>
          <dd className="font-medium">{waTampil(d.no_wa)}</dd>
        </div>
        <div className="flex justify-between gap-3 border-b border-garis/40 py-3">
          <dt className="text-redup">Mulai tinggal</dt>
          <dd className="font-medium">{tanggalPanjang(d.tanggal_masuk)}</dd>
        </div>
        <div className="flex justify-between gap-3 py-3">
          <dt className="text-redup">Jatuh tempo</dt>
          <dd className="font-medium">Setiap tanggal {d.tgl_jatuh_tempo}</dd>
        </div>
      </dl>

      <div className="grid gap-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-redup">Riwayat bayar</h2>
        {d.tagihan.length === 0 ? (
          <p className="rounded-2xl bg-white px-4 py-4 text-sm text-redup">Belum ada tagihan.</p>
        ) : (
          <ul className="rounded-2xl border border-garis/60 bg-white px-4 text-sm">
            {d.tagihan.map((t) => {
              const s = statusBayar(t, d.hariIni);
              return (
                <li key={t.id} className="flex justify-between gap-3 border-b border-garis/40 py-3 last:border-b-0">
                  <span>{namaBulan(t.periode)}</span>
                  <span className={`font-medium ${s === "lunas" ? "text-green-800" : s === "telat" ? "text-red-700" : "text-orange-800"}`}>
                    {s === "lunas"
                      ? `Lunas ${tanggalPendek(t.dibayar_pada as string)} · ${t.metode === "transfer" ? "transfer" : "tunai"}`
                      : s === "telat"
                        ? "Telat, belum dibayar"
                        : "Belum dibayar"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {aktif && (
        <div className="grid gap-2.5">
          <Link href={`/penghuni/${d.id}/ubah`} className="flex h-12 items-center justify-center rounded-2xl border border-ungu bg-white text-sm font-semibold text-ungu-tua">
            Ubah data penghuni
          </Link>
          <TandaiKeluar id={d.id} nama={d.nama} hariIni={d.hariIni} tanggalMasuk={d.tanggal_masuk} />
        </div>
      )}
    </div>
  );
}