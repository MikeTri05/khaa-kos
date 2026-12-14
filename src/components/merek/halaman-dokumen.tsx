import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/merek/logo";

type Props = { judul: string; berlaku: string; children: ReactNode };

export default function HalamanDokumen({ judul, berlaku, children }: Props) {
  return (
    <main className="min-h-dvh bg-latar text-tinta">
      <header className="bg-tinta text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-6 lg:px-10">
          <Link href="/" aria-label="Ke halaman depan">
            <Logo terang />
          </Link>
          <Link href="/" className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/10">
            Kembali
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10 lg:px-10 [&_h2]:mt-8 [&_h2]:font-judul [&_h2]:text-xl [&_h2]:font-bold [&_li]:leading-relaxed [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        <h1 className="font-judul text-3xl font-bold">{judul}</h1>
        <p className="text-sm text-redup">Berlaku sejak {berlaku}</p>
        {children}
      </article>
    </main>
  );
}