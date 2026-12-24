"use client";

import { Drawer } from "antd";
import Link from "next/link";
import { nav, site } from "@/data/site";

export default function MenuDrawer({
  open,
  onClose,
  path,
}: {
  open: boolean;
  onClose: () => void;
  path: string;
}) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      size="min(88vw, 360px)"
      title={<span className="font-display text-lg">Menu</span>}
      styles={{ body: { padding: 0, display: "flex", flexDirection: "column" } }}
    >
      <nav aria-label="Mobile" className="flex flex-col font-sans">
        {[{ href: "/", label: "Home" }, ...nav].map((n) => {
          const current = n.href === "/" ? path === "/" : path.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              onClick={onClose}
              aria-current={current ? "page" : undefined}
              className="border-b border-concrete px-6 py-4 text-xl font-semibold text-ink! aria-[current=page]:bg-brand-deep! aria-[current=page]:text-white!"
            >
              {n.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto grid gap-3 p-6 font-sans text-base">
        <p>Open {site.hours}</p>
        <a href={site.tel} className="btn bg-ink! text-white!">Call {site.phone}</a>
        <a href={site.sms} className="btn btn-line text-ink! hover:bg-concrete!">Text us</a>
      </div>
    </Drawer>
  );
}
