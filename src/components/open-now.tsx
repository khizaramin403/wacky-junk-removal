"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const tick = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};
const hourInTemple = () =>
  Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", hourCycle: "h23" }).format(new Date()));

export function OpenNow({ className = "" }: { className?: string }) {
  const hour = useSyncExternalStore(tick, hourInTemple, () => null);
  const open = hour !== null && hour >= site.opens && hour < site.closes;
  return (
    <p className={`flex items-center gap-2.5 font-medium ${className}`}>
      <span aria-hidden="true" className={`size-2.5 rotate-45 ${open ? "bg-[#35c26b]" : "bg-current opacity-50"}`} />
      {hour === null ? `Open ${site.hours}` : open ? "Open now, until 7 pm" : "Closed now, opens at 8 am"}
    </p>
  );
}
