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

  const current = (href: string) => ((href === "/" ? path === "/" : path.startsWith(href)) ? "page" as const : undefined);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${solid ? "bg-ink" : "bg-transparent"}`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 text-[0.95rem] xl:flex 2xl:gap-8">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={current(n.href)}
              className="relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href={site.tel} className="btn btn-red hidden min-h-11 px-4 text-[0.95rem] sm:inline-flex">
            <PhoneIcon className="size-4" /> {site.phone}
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

      {/* Side drawer for phones and tablets. A click outside closes it. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => { if (e.target === e.currentTarget) menu.current?.close(); }}
        className="drawer on-dark bg-ink text-white"
      >
        <div className="flex min-h-full flex-col px-6 pb-6">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <p className="text-lg font-medium">Menu</p>
            <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="-mr-3 grid size-12 place-items-center">
              <CloseIcon className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="grid border-t border-white/15">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => menu.current?.close()}
                aria-current={current(n.href)}
                className="flex items-center justify-between border-b border-white/15 py-3.5 text-lg transition-colors hover:text-white/70 aria-[current=page]:font-medium aria-[current=page]:after:size-2 aria-[current=page]:after:rotate-45 aria-[current=page]:after:bg-brand"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-2.5 pt-8">
            <a href={site.tel} className="btn btn-red">Call {site.phone}</a>
            <a href={site.sms} className="btn btn-line">Text us</a>
            <p className="mt-2 text-[0.95rem] text-white/65">Open {site.hours}</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
