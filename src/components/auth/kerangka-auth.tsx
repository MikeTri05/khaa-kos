import type { ReactNode } from "react";
import Logo from "@/components/merek/logo";

export default function KerangkaAuth({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <main className="min-h-dvh lg:flex">
      <section className="rounded-b-[28px] bg-tinta px-6 pb-8 pt-10 text-white lg:flex lg:w-1/2 lg:flex-col lg:rounded-none lg:p-16">
        <Logo terang />
        <h1 className="mt-6 max-w-lg font-judul text-3xl font-bold leading-tight lg:mt-auto lg:text-5xl">
          Tahu siapa yang belum bayar, <span className="text-lime">dalam satu layar.</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-lembut lg:text-base">
          Catat kamar, penghuni, dan tagihan bulanan kos kamu langsung dari HP.
        </p>
        <p className="mt-6 hidden text-sm text-lembut lg:mt-auto lg:block">Gratis untuk kos sampai 5 kamar</p>
      </section>

      <section className="flex justify-center px-6 py-8 lg:w-1/2 lg:items-center lg:p-16">
        <div className="w-full max-w-sm">
          <h2 className="font-judul text-2xl font-bold">{judul}</h2>
          <div className="mt-6">{children}</div>
        </div>
      </section>
    </main>
  );
}