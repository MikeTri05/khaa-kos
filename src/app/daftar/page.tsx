import type { Metadata } from "next";
import KerangkaAuth from "@/components/auth/kerangka-auth";
import FormDaftar from "@/components/auth/form-daftar";

export const metadata: Metadata = { title: "Daftar · Khaa Kos" };

export default function DaftarPage() {
  return (
    <KerangkaAuth judul="Buat akun pemilik kos">
      <FormDaftar />
    </KerangkaAuth>
  );
}