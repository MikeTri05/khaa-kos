const KUNCI = "khaa-notifikasi";
export const ACARA_NOTIFIKASI = "khaa-notifikasi";

export function tampilkanPesan(teks: string) {
  window.dispatchEvent(new CustomEvent(ACARA_NOTIFIKASI, { detail: teks }));
}

export function titipPesan(teks: string) {
  try {
    sessionStorage.setItem(KUNCI, teks);
  } catch {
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