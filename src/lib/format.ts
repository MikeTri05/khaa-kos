const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function rupiah(n: number) {
  return `Rp${n.toLocaleString("id-ID")}`;
}

// Tanggal hari ini di WIB, format YYYY-MM-DD
export function hariIniWib() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
}

export function awalBulan(iso: string) {
  return `${iso.slice(0, 7)}-01`;
}

// "2026-12-15" → "15 Des"
export function tanggalPendek(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN_PENDEK[m - 1]}`;
}

// "2026-12-01" → "Desember 2026"
export function namaBulan(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return `${BULAN[m - 1]} ${y}`;
}

// Jumlah hari dari tanggal a ke tanggal b (format YYYY-MM-DD)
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

// "2026-08-03" → "3 Agustus 2026"
export function tanggalPanjang(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}

// Geser periode "2026-12-01" sebanyak n bulan → "2026-11-01" (n = -1)
export function geserBulan(periode: string, n: number) {
  const [y, m] = periode.split("-").map(Number);
  const total = y * 12 + (m - 1) + n;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, "0")}-01`;
}