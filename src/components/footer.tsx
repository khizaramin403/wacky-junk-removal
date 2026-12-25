import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";
import { FacebookIcon, GoogleIcon, InstagramIcon } from "./icons";

const social = [
  { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.google, label: "Google", Icon: GoogleIcon },
];

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid grid-cols-[0.75fr_1fr] gap-x-6 gap-y-10 py-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.4fr_1.1fr_0.8fr_1.1fr] lg:py-12">
        <div className="max-md:col-span-2">
          <Image src="/brand/mark-light.webp" alt="" width={871} height={886} sizes="120px" className="h-20 w-auto" />
          <Image src="/brand/word-light.webp" alt="Wacky Junk Removal" width={1044} height={210} sizes="260px" className="mt-4 h-9 w-auto" />
          <p className="mt-5 max-w-[30ch] text-white/75">Family owned, licensed and insured. Here to help you.</p>
          <ul className="mt-5 flex gap-2.5">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${label}`} title={label} className="grid size-11 place-items-center border border-white/25 transition-colors hover:border-brand hover:bg-brand">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Services" className="max-md:col-span-2">
          <h2 className="text-[0.95rem] font-medium text-white/55">What we haul</h2>
          <ul className="mt-3 grid">
            {services.map((s) => (
              <li key={s.slug}><Link className="inline-block py-1.5 hover:underline" href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Pages">
          <h2 className="text-[0.95rem] font-medium text-white/55">Pages</h2>
          <ul className="mt-3 grid">
            {nav.map((n) => (
              <li key={n.href}><Link className="inline-block py-1.5 hover:underline" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <h2 className="text-[0.95rem] font-medium text-white/55">Call, text or visit</h2>
          <a href={site.tel} className="mt-3 block font-display text-[1.6rem] md:text-3xl hover:underline">{site.phone}</a>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-3 block py-1.5 hover:underline">{site.street}<br />{site.city}</a>
          <p className="mt-1.5">{site.hours}</p>
        </address>
      </div>
    </footer>
  );
}
