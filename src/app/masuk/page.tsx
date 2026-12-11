import type { Metadata } from "next";
import KerangkaAuth from "@/components/auth/kerangka-auth";
import FormMasuk from "@/components/auth/form-masuk";

export const metadata: Metadata = { title: "Masuk · Khaa Kos" };

export default function MasukPage() {
  return (
    <KerangkaAuth judul="Masuk ke akunmu">
      <FormMasuk />
    </KerangkaAuth>
  );
}