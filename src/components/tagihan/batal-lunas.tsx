"use client";

import { tampilkanPesan } from "@/lib/notifikasi";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// Untuk membetulkan tagihan yang salah ditandai lunas
export default function BatalLunas({ id }: { id: string }) {
  const router = useRouter();
  const [yakin, setYakin] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "gagal">("idle");

  async function batalkan() {
    setStatus("loading");
    const { error } = await createClient().from("tagihan").update({ dibayar_pada: null, metode: null }).eq("id", id);
    if (error) {
      setStatus("gagal");
      return;
    }
    tampilkanPesan("Tanda lunas dibatalkan");
    router.refresh();
  }

  if (status === "loading") return <p className="text-xs text-redup">Menyimpan...</p>;

  if (!yakin) {
    return (
      <button type="button" onClick={() => setYakin(true)} className="text-xs font-medium text-redup underline underline-offset-2">
        Batalkan
      </button>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <p className="text-xs text-redup">Jadi belum bayar?</p>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => setYakin(false)} className="h-8 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Tidak</button>
        <button type="button" onClick={batalkan} className="h-8 rounded-full bg-red-700 px-3 text-xs font-semibold text-white">Ya</button>
      </div>
      {status === "gagal" && <p className="text-xs text-red-700">Gagal, coba lagi.</p>}
    </div>
  );
}