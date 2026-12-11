export default function Logo({ terang = false }: { terang?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
      <div>
        <p className="font-judul text-lg font-bold leading-tight">Khaa Kos</p>
        <p className={`text-xs ${terang ? "text-lembut" : "text-redup"}`}>oleh Khaa Works</p>
      </div>
    </div>
  );
}