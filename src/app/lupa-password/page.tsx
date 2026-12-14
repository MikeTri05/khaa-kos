import type { Metadata } from "next";
import KerangkaAuth from "@/components/auth/kerangka-auth";
import FormLupaPassword from "@/components/auth/form-lupa-password";

export const metadata: Metadata = { title: "Lupa password · Khaa Kos" };

export default function LupaPasswordPage() {
  return (
    <KerangkaAuth judul="Lupa password">
      <FormLupaPassword />
    </KerangkaAuth>
  );
}