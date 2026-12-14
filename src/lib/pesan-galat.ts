// Ubah pesan error Supabase (bahasa Inggris) menjadi kalimat yang mudah dipahami.
export function pesanGalat(pesan: string): string {
  const p = pesan.toLowerCase();
  if (p.includes("invalid login credentials")) return "Email atau password salah.";
  if (p.includes("already registered")) return "Email ini sudah terdaftar. Silakan masuk.";
  if (p.includes("email not confirmed")) return "Email belum dikonfirmasi. Cek kotak masuk email kamu.";
  if (p.includes("rate limit") || p.includes("too many")) return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";

  // Pesan dari database kita sendiri
  if (p.includes("paket kamu maksimal")) return pesan;
  if (p.includes("sudah punya kos")) return "Kamu sudah punya kos terdaftar.";
  if (p.includes("jumlah kamar")) return "Jumlah kamar harus 1 sampai 100.";
  if (p.includes("penghuni_satu_aktif_per_kamar")) return "Kamar ini sudah ada penghuninya. Pilih kamar lain.";
  if (p.includes("no_wa_check")) return "Nomor WhatsApp tidak valid.";
  if (p.includes("kamar_kos_id_nomor_key")) return "Nomor kamar ini sudah dipakai. Pakai nomor lain.";
  if (p.includes("foreign key") || p.includes("penghuni_kamar_id")) return "Kamar ini punya riwayat penghuni, jadi tidak bisa dihapus.";
  if (p.includes("different from the old")) return "Password baru harus berbeda dari password lama.";
  if (p.includes("password")) return "Password minimal 8 karakter.";
  if (p.includes("fetch") || p.includes("network")) return "Koneksi bermasalah. Periksa internet kamu.";

  console.error("Supabase:", pesan);
  return `Terjadi kesalahan: ${pesan}`;
}