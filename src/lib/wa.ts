import { namaBulan, rupiah, tanggalPendek } from "@/lib/format";

// "6281234567890" → "0812-3456-7890" untuk ditampilkan
export function waTampil(no: string | null) {
  if (!no) return "-";
  const lokal = no.startsWith("62") ? `0${no.slice(2)}` : no;
  return lokal.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

type DataPesan = { noWa: string | null; nama: string; kos: string; kamar: string; periode: string; jumlah: number; jatuhTempo: string };

export function linkPengingat(d: DataPesan) {
  if (!d.noWa) return null;
  const pesan = `Halo Kak ${d.nama}, ini pengingat dari ${d.kos}. Tagihan kamar ${d.kamar} bulan ${namaBulan(d.periode)} sebesar ${rupiah(d.jumlah)}, jatuh tempo ${tanggalPendek(d.jatuhTempo)}. Mohon dibayar ya, terima kasih.`;
  return `https://wa.me/${d.noWa}?text=${encodeURIComponent(pesan)}`;
}


// Link chat ke admin Khaa Works dengan pesan yang sudah terisi
export function linkAdmin(pesan: string) {
  return `https://wa.me/${process.env.NEXT_PUBLIC_WA_ADMIN ?? ""}?text=${encodeURIComponent(pesan)}`;
}