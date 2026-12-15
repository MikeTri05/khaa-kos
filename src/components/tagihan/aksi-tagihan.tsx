"use client";

import { tampilkanPesan } from "@/lib/notifikasi";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { hariIniWib } from "@/lib/format";

export default function AksiTagihan({ id, waLink }: { id: string; waLink: string | null }) {
  const router = useRouter();
  const [pilih, setPilih] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "gagal">("idle");

  async function lunasi(metode: "tunai" | "transfer") {
    setStatus("loading");
    const { error } = await createClient()
      .from("tagihan")
      .update({ dibayar_pada: hariIniWib(), metode })
      .eq("id", id);

    if (error) {
      setStatus("gagal");
      return;
    }
    tampilkanPesan(`Tagihan ditandai lunas (${metode})`);
    router.refresh();
  }

  if (status === "loading") return <p className="text-xs text-redup">Menyimpan...</p>;

  if (pilih) {
    return (
      <div className="flex flex-col items-end gap-1.5">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => lunasi("tunai")} className="h-9 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Tunai</button>
          <button type="button" onClick={() => lunasi("transfer")} className="h-9 rounded-full border border-garis bg-white px-3 text-xs font-semibold">Transfer</button>
        </div>
        <button type="button" onClick={() => setPilih(false)} className="text-xs text-redup">Batal</button>
        {status === "gagal" && <p className="text-xs text-red-700">Gagal menyimpan, coba lagi.</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1.5">
      {waLink && (
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center gap-1.5 rounded-full bg-tinta px-3 text-xs font-semibold text-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C6F432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" /></svg>
          Ingatkan
        </a>
      )}
      <button type="button" onClick={() => setPilih(true)} className="h-9 rounded-full border border-ungu bg-white px-3 text-xs font-semibold text-ungu-tua">
        Tandai lunas
      </button>
    </div>
  );
}