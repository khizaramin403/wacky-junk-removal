"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = (href: string) => (path.startsWith(href) ? "page" as const : undefined);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${solid ? "bg-ink" : "bg-transparent"}`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={current(n.href)}
              className="relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href={site.tel} className="btn btn-red hidden min-h-12 px-5 sm:inline-flex">
            <PhoneIcon /> {site.phone}
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="grid size-12 place-items-center xl:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label="Menu" className="sheet on-dark bg-ink text-white">
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-20 shrink-0 items-center justify-between">
            <span onClick={() => menu.current?.close()}><Logo /></span>
            <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="grid size-12 place-items-center">
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap grid flex-1 content-center py-4">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => menu.current?.close()}
                aria-current={current(n.href)}
                className="border-b border-white/15 py-3 font-display text-[clamp(2.1rem,7vh,3.5rem)] leading-none hover:text-white/70 aria-[current=page]:text-[#ff5a5f]"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="wrap grid gap-3 pb-6 sm:grid-cols-2">
            <a href={site.tel} className="btn btn-red">Call {site.phone}</a>
            <a href={site.sms} className="btn btn-line">Text us</a>
            <p className="text-white/70">Open {site.hours}</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
