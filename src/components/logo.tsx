import Image from "next/image";
import Link from "next/link";

/** The real brush logo, white version. Only used on dark backgrounds. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Wacky Junk Removal, home" className={`flex shrink-0 items-center gap-3 ${className}`}>
      <Image src="/brand/mark-light.webp" alt="" width={871} height={886} sizes="56px" loading="eager" className="h-12 w-auto md:h-14" />
      <Image src="/brand/word-light.webp" alt="" width={1044} height={210} sizes="200px" loading="eager" className="h-7 w-auto [filter:brightness(0)_invert(1)] md:h-8" />
    </Link>
  );
}
