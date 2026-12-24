"use client";

import { useState, useSyncExternalStore } from "react";
import { site, smsWith } from "@/data/site";
import { ChatIcon, PhoneIcon } from "./icons";

const noop = () => () => {};
const today = () => new Date().toDateString();

function nextWeekends(from: string) {
  const d = new Date(from);
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
  return Array.from({ length: 8 }, () => {
    const sat = new Date(d);
    const sun = new Date(d);
    sun.setDate(sun.getDate() + 1);
    d.setDate(d.getDate() + 7);
    const f = (x: Date) => x.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return { sat: f(sat), label: `${f(sat)} to ${f(sun)}` };
  });
}

/** Picks a weekend and writes the text. It does not check availability. */
export function WeekendPicker() {
  // Dates depend on the visitor's clock, so they only render in the browser.
  const day = useSyncExternalStore(noop, today, () => null);
  const [pick, setPick] = useState<string | null>(null);
  const [load, setLoad] = useState("");
  const message = [
    "Hi, I'd like to rent the dump trailer.",
    pick && `Weekend: ${pick}`,
    load.trim() && `Loading: ${load.trim()}`,
  ].filter(Boolean).join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <fieldset>
        <legend className="text-lg font-semibold">Which weekend?</legend>
        <div className="mt-4 grid min-h-[17rem] grid-cols-2 content-start gap-2 sm:grid-cols-4">
          {day && nextWeekends(day).map((w) => (
            <button key={w.label} type="button" aria-pressed={pick === w.label} onClick={() => setPick(pick === w.label ? null : w.label)} className="flex min-h-32 flex-col justify-between bg-white/10 p-4 text-left transition-colors hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-ink">
              <span className="text-base opacity-80">Sat to Sun</span>
              <span className="font-display text-4xl leading-none">{w.sat}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col">
        <label className="grid gap-3 text-lg font-semibold">
          What are you loading?
          <input value={load} onChange={(e) => setLoad(e.target.value)} placeholder="Garage clutter, old fence, brush" className="field font-normal" />
        </label>
        <a href={smsWith(message)} className="btn btn-white mt-6 text-lg"><ChatIcon /> {pick ? `Ask about ${pick}` : "Ask about the trailer"}</a>
        <a href={site.tel} className="btn btn-line mt-3 text-lg"><PhoneIcon /> Call {site.phone}</a>
        <p className="mt-4 text-white/85">This sends us a text with your dates. We&apos;ll reply to say if the trailer is free and what it costs.</p>
      </div>
    </div>
  );
}
