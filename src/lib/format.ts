const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function rupiah(n: number) {
  return `Rp${n.toLocaleString("id-ID")}`;
}

export function hariIniWib() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
}

export function awalBulan(iso: string) {
  return `${iso.slice(0, 7)}-01`;
}

export function tanggalPendek(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN_PENDEK[m - 1]}`;
}

export function namaBulan(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return `${BULAN[m - 1]} ${y}`;
}

export function selisihHari(a: string, b: string) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

export function inisial(nama: string) {
  return nama
    .split(" ")
    .filter(Boolean)
    .map((k) => k[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function tanggalPanjang(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}

export function geserBulan(periode: string, n: number) {
  const [y, m] = periode.split("-").map(Number);
  const total = y * 12 + (m - 1) + n;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, "0")}-01`;
}