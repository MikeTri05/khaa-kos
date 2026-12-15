import type { ReactNode } from "react";
import SidebarWeb from "@/components/app/sidebar-web";
import Notifikasi from "@/components/app/notifikasi";

// Layout bersama halaman aplikasi: sidebar di layar lebar, menu bawah di HP
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lg:flex">
      <SidebarWeb />
      <div className="min-w-0 flex-1">{children}</div>
      <Notifikasi />
    </div>
  );
}