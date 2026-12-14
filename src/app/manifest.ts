import type { MetadataRoute } from "next";

// Identitas aplikasi saat dipasang di layar utama HP
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Khaa Kos · Kelola kos dari HP",
    short_name: "Khaa Kos",
    description: "Catat kamar, penghuni, dan tagihan bulanan kos dalam satu layar.",
    lang: "id",
    start_url: "/beranda",
    scope: "/",
    display: "standalone",
    background_color: "#f6f5fb",
    theme_color: "#141224",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Muncul saat ikon di layar utama ditekan lama (Android)
    shortcuts: [
      { name: "Tagihan", url: "/tagihan" },
      { name: "Tambah penghuni", url: "/penghuni/tambah" },
    ],
  };
}