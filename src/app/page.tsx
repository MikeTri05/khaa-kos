import { redirect } from "next/navigation";

// Pengalihan utama diatur di src/proxy.ts. Ini hanya cadangan.
export default function Home() {
  redirect("/masuk");
}