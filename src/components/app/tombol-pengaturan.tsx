import Link from "next/link";

export default function TombolPengaturan() {
  return (
    <Link href="/pengaturan" aria-label="Pengaturan" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-garis bg-white">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
      </svg>
    </Link>
  );
}