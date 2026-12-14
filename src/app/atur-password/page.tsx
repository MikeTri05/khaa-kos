import type { Metadata } from "next";
import KerangkaAuth from "@/components/auth/kerangka-auth";
import FormAturPassword from "@/components/auth/form-atur-password";

export const metadata: Metadata = { title: "Atur password baru · Khaa Kos" };

export default function AturPasswordPage() {
  return (
    <KerangkaAuth judul="Atur password baru">
      <FormAturPassword />
    </KerangkaAuth>
  );
}