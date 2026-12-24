"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";
import { Logo } from "./logo";

// Ant Design's drawer is only downloaded when someone reaches for the menu.
const loadDrawer = () => import("./menu-drawer");
const MenuDrawer = dynamic(loadDrawer, { ssr: false });

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path.startsWith(n.href) ? "page" : undefined}
              className="border-b-[3px] border-transparent py-1 font-medium hover:border-ink aria-[current=page]:border-brand"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.tel} className="btn btn-ink hidden sm:inline-flex">
            Call {site.phone}
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onPointerEnter={loadDrawer}
            onFocus={loadDrawer}
            onClick={() => {
              setUsed(true);
              setOpen(true);
            }}
            className="grid size-12 place-items-center rounded-[5px] hover:bg-concrete lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
      {used && <MenuDrawer open={open} onClose={() => setOpen(false)} path={path} />}
    </header>
  );
}
