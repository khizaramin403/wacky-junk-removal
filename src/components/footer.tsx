import Link from "next/link";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="h2">We make clutter go away.</p>
          <address className="mt-5 grid gap-1 text-lg not-italic">
            <a href={site.tel} className="link w-fit">{site.phone}</a>
            <a href={site.directions} className="w-fit hover:underline">{site.street}, {site.city}</a>
            <span>{site.hours}</span>
          </address>
          <p className="mt-4 text-white/75">Licensed and insured. Family owned.</p>
        </div>
        <ul className="grid content-start gap-2.5">
          {services.map((s) => (
            <li key={s.slug}><Link className="hover:underline" href={`/services/${s.slug}`}>{s.name}</Link></li>
          ))}
        </ul>
        <ul className="grid content-start gap-2.5">
          {nav.map((n) => (
            <li key={n.href}><Link className="hover:underline" href={n.href}>{n.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
