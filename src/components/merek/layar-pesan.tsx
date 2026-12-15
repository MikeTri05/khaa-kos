import type { ReactNode } from "react";
import Logo from "@/components/merek/logo";

type Props = {
  sorot: string; // tulisan di jendela yang disorot, misalnya "404"
  warnaSorot: string;
  judul: string;
  isi: string;
  children: ReactNode; // tombol-tombol
};

// Layar penuh untuk halaman tidak ditemukan dan halaman gagal dimuat
export default function LayarPesan({ sorot, warnaSorot, judul, isi, children }: Props) {
  return (
    <main className="flex min-h-dvh flex-col bg-tinta px-5 py-6 text-white lg:px-10">
      <Logo terang />

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
        <div aria-hidden="true" className="grid w-48 grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) =>
            i === 4 ? (
              <div key={i} className={`grid aspect-[4/5] place-items-center rounded-lg font-judul text-lg font-bold text-tinta ${warnaSorot}`}>
                {sorot}
              </div>
            ) : (
              <div key={i} className="aspect-[4/5] rounded-lg border border-dashed border-white/20" />
            ),
          )}
        </div>

        <h1 className="mt-10 font-judul text-4xl font-bold leading-tight tracking-[-0.02em]">{judul}</h1>
        <p className="mt-3 max-w-sm leading-relaxed text-lembut">{isi}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>
      </div>
    </main>
  );
}