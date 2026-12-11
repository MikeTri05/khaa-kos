"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function TombolKeluar() {
  const [loading, setLoading] = useState(false);

  async function keluar() {
    setLoading(true);
    await createClient().auth.signOut();
    // Muat ulang penuh supaya halaman yang tersimpan saat masih login ikut terbuang
    window.location.assign("/masuk");
  }

  return (
    <button
      type="button"
      onClick={keluar}
      disabled={loading}
      className="h-11 rounded-xl border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 disabled:opacity-60"
    >
      {loading ? "Keluar..." : "Keluar"}
    </button>
  );
}