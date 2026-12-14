import type { Metadata } from "next";
import Link from "next/link";
import HalamanDokumen from "@/components/merek/halaman-dokumen";
import { linkAdmin } from "@/lib/wa";

export const metadata: Metadata = { title: "Syarat & Ketentuan · Khaa Kos" };

export default function SyaratPage() {
  const kontak = linkAdmin("Halo Khaa Works, saya mau bertanya soal Khaa Kos.");

  return (
    <HalamanDokumen judul="Syarat & Ketentuan" berlaku="15 Desember 2026">
      <p>
        Dengan membuat akun Khaa Kos, kamu setuju dengan syarat berikut. Khaa Kos dikelola oleh Khaa Works.
      </p>

      <h2>Akun</h2>
      <ul>
        <li>Isi data akun dengan benar, termasuk email dan nomor WhatsApp yang aktif.</li>
        <li>Jaga kerahasiaan password. Semua kegiatan di akunmu menjadi tanggung jawabmu.</li>
        <li>Satu akun dipakai untuk mengelola satu kos.</li>
      </ul>

      <h2>Paket dan pembayaran</h2>
      <ul>
        <li>Paket gratis berlaku untuk kos sampai 5 kamar.</li>
        <li>
          Untuk lebih dari 5 kamar dipakai paket berbayar. Harga dan cara bayar disepakati lewat WhatsApp sebelum
          paket diaktifkan.
        </li>
      </ul>

      <h2>Penggunaan yang tidak diizinkan</h2>
      <ul>
        <li>Mengisi data orang lain tanpa sepengetahuan mereka.</li>
        <li>Memakai Khaa Kos untuk mengirim pesan yang mengganggu atau menipu penghuni.</li>
        <li>Mencoba membobol, membebani, atau mengganggu sistem Khaa Kos.</li>
      </ul>
      <p>Akun yang melanggar dapat kami tangguhkan atau hapus.</p>

      <h2>Data dan catatan pembayaran</h2>
      <p>
        Data yang kamu masukkan tetap milikmu. Cara kami menjaganya dijelaskan di{" "}
        <Link href="/privasi" className="font-semibold text-ungu-tua underline">Kebijakan Privasi</Link>. Catatan
        pembayaran di Khaa Kos adalah catatan yang kamu isi sendiri, jadi pastikan cocok dengan uang yang benar-benar
        kamu terima.
      </p>

      <h2>Ketersediaan layanan</h2>
      <p>
        Kami berusaha agar Khaa Kos selalu bisa dipakai, tetapi sesekali bisa ada gangguan atau pemeliharaan. Fitur
        dapat berubah seiring pengembangan.
      </p>

      <h2>Batas tanggung jawab</h2>
      <p>
        Khaa Kos adalah alat bantu pencatatan. Kami tidak bertanggung jawab atas kerugian akibat data yang salah
        diisi, maupun atas perselisihan antara pemilik dan penghuni kos.
      </p>

      <h2>Berhenti memakai layanan</h2>
      <p>Kamu bisa berhenti kapan saja dan meminta akun serta datamu dihapus.</p>

      <h2>Perubahan syarat</h2>
      <p>
        Syarat ini dapat diperbarui. Kalau ada perubahan penting, kami akan memberi tahu lewat aplikasi atau email.
        Syarat ini mengikuti hukum yang berlaku di Indonesia.
      </p>

      <h2>Hubungi kami</h2>
      <p>
        Pertanyaan bisa dikirim lewat{" "}
        <a href={kontak} target="_blank" rel="noopener noreferrer" className="font-semibold text-ungu-tua underline">
          WhatsApp Khaa Works
        </a>
        .
      </p>
    </HalamanDokumen>
  );
}