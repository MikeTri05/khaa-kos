import MenuBawah from "@/components/app/menu-bawah";

export default function SegeraHadir({ judul }: { judul: string }) {
  return (
    <>
      <main className="mx-auto min-h-dvh max-w-md px-5 pb-28 pt-6">
        <h1 className="font-judul text-2xl font-bold">{judul}</h1>
        <p className="mt-6 rounded-2xl bg-white px-4 py-6 text-center text-sm text-redup">
          Halaman ini sedang dibuat dan hadir di tahap berikutnya.
        </p>
      </main>
      <MenuBawah />
    </>
  );
}