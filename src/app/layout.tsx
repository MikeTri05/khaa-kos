import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Khaa Kos · Kelola kos dari HP",
  description: "Catat kamar, penghuni, dan tagihan bulanan kos dalam satu layar. Oleh Khaa Works.",
  applicationName: "Khaa Kos",
  appleWebApp: { capable: true, title: "Khaa Kos", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#141224",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}