// Notifikasi kecil setelah menyimpan. Aman dipakai di komponen "use client".
const KUNCI = "khaa-notifikasi";
export const ACARA_NOTIFIKASI = "khaa-notifikasi";

// Tampilkan sekarang, tanpa pindah halaman
export function tampilkanPesan(teks: string) {
  window.dispatchEvent(new CustomEvent(ACARA_NOTIFIKASI, { detail: teks }));
}

// Titipkan untuk ditampilkan di halaman berikutnya (dipakai sebelum window.location.assign)
export function titipPesan(teks: string) {
  try {
    sessionStorage.setItem(KUNCI, teks);
  } catch {
    // Penyimpanan browser tidak tersedia: lewati saja notifikasinya
  }
}

export function ambilTitipan(): string | null {
  try {
    const teks = sessionStorage.getItem(KUNCI);
    sessionStorage.removeItem(KUNCI);
    return teks;
  } catch {
    return null;
  }
}