// Kerangka abu-abu yang tampil selama data dimuat
export default function Memuat({ jenis = "daftar" }: { jenis?: "daftar" | "form" }) {
  return (
    <div role="status" className="grid gap-4">
      <span className="sr-only">Memuat...</span>
      <div className="h-8 w-44 animate-pulse rounded-lg bg-garis/70" />

      {jenis === "daftar" ? (
        <>
          <div className="h-28 animate-pulse rounded-2xl bg-garis/70" />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex h-16 animate-pulse items-center gap-3 rounded-xl bg-white px-4"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-garis/70" />
              <div className="grid flex-1 gap-2">
                <div className="h-3 w-1/2 rounded bg-garis/70" />
                <div className="h-3 w-1/3 rounded bg-garis/50" />
              </div>
            </div>
          ))}
        </>
      ) : (
        [0, 1, 2].map((i) => (
          <div key={i} className="grid animate-pulse gap-2" style={{ animationDelay: `${i * 150}ms` }}>
            <div className="h-3 w-24 rounded bg-garis/70" />
            <div className="h-12 rounded-xl bg-white" />
          </div>
        ))
      )}
    </div>
  );
}