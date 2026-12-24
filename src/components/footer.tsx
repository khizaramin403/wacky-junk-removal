import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_0.8fr_1.1fr] lg:py-20">
        <div>
          <Image src="/brand/mark-light.webp" alt="" width={871} height={886} sizes="120px" className="h-28 w-auto" />
          <Image src="/brand/word-light.webp" alt="Wacky Junk Removal" width={1044} height={210} sizes="260px" className="mt-4 h-11 w-auto" />
          <p className="mt-5 max-w-[30ch] text-white/75">Family owned, licensed and insured. Here to help you.</p>
        </div>
        <nav aria-label="Services">
          <h2 className="font-semibold text-white/60">What we haul</h2>
          <ul className="mt-3 grid">
            {services.map((s) => (
              <li key={s.slug}><Link className="inline-block py-1.5 hover:underline" href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Pages">
          <h2 className="font-semibold text-white/60">Pages</h2>
          <ul className="mt-3 grid">
            {nav.map((n) => (
              <li key={n.href}><Link className="inline-block py-1.5 hover:underline" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <h2 className="font-semibold text-white/60">Call, text or visit</h2>
          <a href={site.tel} className="mt-3 block font-display text-4xl hover:underline">{site.phone}</a>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-3 block py-1.5 hover:underline">{site.street}<br />{site.city}</a>
          <p className="mt-1.5">{site.hours}</p>
        </address>
      </div>
    </footer>
  );
}
