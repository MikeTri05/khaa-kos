export type StatusBayar = "lunas" | "belum" | "telat" | "terisi";

type TagihanStatus = { jatuh_tempo: string; dibayar_pada: string | null };

// Status bayar bulan ini dari satu tagihan (tidak ada tagihan = belum terbit)
export function statusBayar(t: TagihanStatus | undefined, hariIni: string): StatusBayar {
  if (!t) return "terisi";
  if (t.dibayar_pada) return "lunas";
  return t.jatuh_tempo < hariIni ? "telat" : "belum";
}

export const LABEL_STATUS: Record<StatusBayar, { teks: string; gaya: string }> = {
  lunas: { teks: "Lunas", gaya: "bg-green-50 text-green-800" },
  belum: { teks: "Belum bayar", gaya: "bg-orange-50 text-orange-800" },
  telat: { teks: "Telat", gaya: "bg-red-50 text-red-700" },
  terisi: { teks: "Belum ada tagihan", gaya: "bg-latar text-redup" },
};