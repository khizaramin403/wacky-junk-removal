import Link from "next/link";

export function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 2 62 32 32 62 2 32Z" fill="#fff" stroke="#0f0101" strokeWidth="3.5" />
      <path d="M19 27c3 5 4 9 5 13 3-7 6-12 9-15 0 5 0 9 1 13 4-7 8-13 13-17" fill="none" stroke="#da4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <Diamond className="size-11" />
      <span className="font-display text-[1.05rem] leading-[1.05]">
        Wacky
        <br />
        Junk Removal
      </span>
    </Link>
  );
}
