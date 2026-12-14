import type { Metadata } from "next";
import HalamanDokumen from "@/components/merek/halaman-dokumen";
import { linkAdmin } from "@/lib/wa";

export const metadata: Metadata = { title: "Kebijakan Privasi · Khaa Kos" };

export default function PrivasiPage() {
  const kontak = linkAdmin("Halo Khaa Works, saya mau bertanya soal data saya di Khaa Kos.");

  return (
    <HalamanDokumen judul="Kebijakan Privasi" berlaku="15 Desember 2026">
      <p>
        Khaa Kos adalah layanan dari Khaa Works untuk membantu pemilik kos mencatat kamar, penghuni, dan tagihan
        bulanan. Halaman ini menjelaskan data apa yang kami simpan, untuk apa, dan bagaimana kami menjaganya.
      </p>

      <h2>Data yang kami simpan</h2>
      <ul>
        <li>
          <strong>Data akun pemilik:</strong> nama, email, dan nomor WhatsApp. Password disimpan dalam bentuk
          teracak sehingga tidak bisa dibaca, termasuk oleh kami.
        </li>
        <li>
          <strong>Data kos:</strong> nama dan alamat kos, nomor kamar, dan harga sewa yang kamu isi.
        </li>
        <li>
          <strong>Data penghuni:</strong> nama, nomor WhatsApp, tanggal masuk dan keluar, serta catatan pembayaran
          yang kamu isi.
        </li>
      </ul>

      <h2>Untuk apa data dipakai</h2>
      <ul>
        <li>Menjalankan fitur Khaa Kos, seperti membuat tagihan bulanan dan menampilkan siapa yang belum bayar.</li>
        <li>Mengirim email yang berhubungan dengan akun, seperti aktivasi akun dan atur ulang password.</li>
        <li>Menghubungi kamu soal akun atau paket langganan.</li>
      </ul>
      <p>Kami tidak menjual data kamu dan tidak memakainya untuk iklan.</p>

      <h2>Data penghuni</h2>
      <p>
        Data penghuni kamu isi sendiri sebagai pemilik kos. Beri tahu penghuni bahwa nama dan nomor WhatsApp mereka
        dicatat untuk keperluan tagihan. Pesan pengingat dikirim dari WhatsApp milikmu sendiri. Khaa Kos hanya
        menyiapkan teks pesannya dan tidak pernah menghubungi penghuni secara langsung.
      </p>

      <h2>Siapa yang bisa melihat data</h2>
      <p>
        Data kos dan penghuni hanya bisa dibuka oleh akunmu sendiri. Aturan ini dijaga langsung oleh database, bukan
        hanya oleh tampilan aplikasi. Tim Khaa Works hanya membuka data bila diperlukan untuk memperbaiki masalah
        teknis atau atas permintaanmu.
      </p>

      <h2>Layanan pihak ketiga</h2>
      <ul>
        <li><strong>Supabase:</strong> database dan sistem login, dengan server di Singapura.</li>
        <li><strong>Vercel:</strong> tempat website Khaa Kos dijalankan.</li>
        <li><strong>Resend:</strong> pengiriman email akun.</li>
      </ul>

      <h2>Cookie</h2>
      <p>Kami hanya memakai cookie login agar kamu tetap masuk. Tidak ada cookie iklan atau pelacak.</p>

      <h2>Menyimpan dan menghapus data</h2>
      <p>
        Data disimpan selama akunmu aktif. Kamu bisa mengubah data kapan saja lewat aplikasi. Kalau ingin menghapus
        akun beserta seluruh datanya, atau meminta salinan data, hubungi kami. Akun yang dihapus beserta datanya tidak
        bisa dikembalikan.
      </p>

      <h2>Perubahan kebijakan</h2>
      <p>Kalau ada perubahan penting, kami akan memberi tahu lewat aplikasi atau email.</p>

      <h2>Hubungi kami</h2>
      <p>
        Pertanyaan soal data kamu bisa dikirim lewat{" "}
        <a href={kontak} target="_blank" rel="noopener noreferrer" className="font-semibold text-ungu-tua underline">
          WhatsApp Khaa Works
        </a>
        .
      </p>
    </HalamanDokumen>
  );
}