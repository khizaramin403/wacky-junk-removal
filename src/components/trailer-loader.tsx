"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { site, smsWith } from "@/data/site";
import { JunkArt, junk, type JunkId } from "./junk";

const loadFeatures = () => import("./motion-features").then((r) => r.default);
const ids = Object.keys(junk) as JunkId[];
const MAX = 12;

type Loaded = { key: number; id: JunkId };

function listText(items: Loaded[]) {
  return ids
    .map((id) => ({ id, n: items.filter((i) => i.id === id).length }))
    .filter((x) => x.n > 0)
    .map(({ id, n }) => `${n} ${n > 1 ? junk[id].many : junk[id].one}`)
    .join(", ");
}

export function TrailerLoader({ detailed = false }: { detailed?: boolean }) {
  const [items, setItems] = useState<Loaded[]>([
    { key: 1, id: "couch" },
    { key: 2, id: "fridge" },
    { key: 3, id: "boxes" },
    { key: 4, id: "dresser" },
    { key: 5, id: "mattress" },
    { key: 6, id: "washer" },
  ]);
  const [where, setWhere] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [hauling, setHauling] = useState(false);
  const next = useRef(7);
  const rig = useRef<HTMLDivElement>(null);

  const full = items.length >= MAX;
  const locked = full || hauling;
  const list = listText(items);
  const message = [
    "Hi, I'd like a free junk removal quote.",
    list && `I need this gone: ${list}.`,
    where.trim() && `Address: ${where.trim()}.`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ]
    .filter(Boolean)
    .join(" ");

  function update(fn: (cur: Loaded[]) => Loaded[]) {
    setCopied(false);
    setItems(fn);
  }
  function add(id: JunkId) {
    if (locked) return;
    const key = next.current++;
    update((cur) => [...cur, { key, id }]);
  }
  // anime.js is only downloaded the first time someone hauls a load away.
  async function haul() {
    const el = rig.current;
    if (!el || hauling || items.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update(() => []);
      return;
    }
    setHauling(true);
    try {
      const { animate } = await import("animejs");
      const wheels = el.querySelectorAll("[data-wheel]");
      const away = window.innerWidth;
      animate(wheels, { rotate: [0, 1080], duration: 1100, ease: "inQuad" });
      await animate(el, { translateX: [0, away], duration: 1100, ease: "inQuad" });
      update(() => []);
      animate(wheels, { rotate: [0, 1080], duration: 1000, ease: "outQuad" });
      await animate(el, { translateX: [-away, 0], duration: 1000, ease: "outQuad" });
      el.style.transform = "";
    } finally {
      setHauling(false);
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-w-0">
          {/* Trailer */}
          <div ref={rig} className="relative pb-9" role="group" aria-label="Your trailer load">
            <div className="relative mx-auto flex h-56 max-w-[560px] flex-wrap-reverse content-start items-end justify-center gap-x-1.5 px-6 sm:h-64">
              <AnimatePresence initial={false}>
                {items.map((it) => (
                  <m.button
                    key={it.key}
                    type="button"
                    onClick={() => update((cur) => cur.filter((x) => x.key !== it.key))}
                    aria-label={`Take the ${junk[it.id].one} off`}
                    title="Tap to take it off"
                    initial={{ y: -150, opacity: 0, rotate: -7 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -60, opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                    className="relative"
                  >
                    <JunkArt id={it.id} />
                  </m.button>
                ))}
              </AnimatePresence>
              {/* Mesh tailgate */}
              <div aria-hidden="true" className="mesh pointer-events-none absolute inset-x-0 bottom-0 h-24 border-[6px] border-ink">
                <div className="flex h-full justify-evenly">
                  <i className="w-1.5 bg-ink" /><i className="w-1.5 bg-ink" /><i className="w-1.5 bg-ink" />
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="relative mx-auto max-w-[590px]">
              <div className="h-3.5 rounded-sm bg-ink" />
              <div className="absolute left-1/2 top-0 flex -translate-x-1/2 gap-3">
                {[0, 1].map((w) => (
                  <span key={w} data-wheel className="relative grid size-14 place-items-center rounded-full border-[9px] border-ink bg-white">
                    <span className="absolute h-1 w-full bg-ink" />
                    <span className="absolute h-full w-1 bg-ink" />
                    <span className="size-3 rounded-full bg-ink" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 rounded-[5px] bg-white p-4 text-ink sm:p-5">
            <h2 className="text-lg font-semibold">What needs to go? Tap to load it.</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {ids.map((id) => (
                <button
                  key={id}
                  type="button"
                  disabled={locked}
                  onClick={() => add(id)}
                  className="min-h-11 rounded-[5px] bg-concrete px-3 text-[0.95rem] font-medium first-letter:uppercase hover:bg-sun active:bg-sun disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="inline-block first-letter:uppercase">{junk[id].one}</span>
                </button>
              ))}
            </div>
            {detailed && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 font-medium">
                  Pickup address
                  <input value={where} onChange={(e) => setWhere(e.target.value)} autoComplete="street-address" className="h-12 rounded-[5px] border-2 border-ink px-3 font-normal" />
                </label>
                <label className="grid gap-1.5 font-medium">
                  Anything else we should know
                  <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Stairs, gate code, best day" className="h-12 rounded-[5px] border-2 border-ink px-3 font-normal placeholder:text-soot/70" />
                </label>
              </div>
            )}
            <p aria-live="polite" className="mt-4 min-h-12 leading-snug">
              {items.length === 0
                ? "The trailer is empty. Tap something above to load it."
                : `Your load: ${list}.`}
              {full && " That's a full trailer here. Bigger jobs are fine, just tell us."}
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a href={smsWith(message)} className="btn btn-ink flex-1">Text this list for a quote</a>
              <button type="button" onClick={copy} className="btn btn-line">
                {copied ? "Copied" : "Copy the list"}
              </button>
            </div>
            <button
              type="button"
              onClick={haul}
              disabled={hauling || items.length === 0}
              className="link mt-3 min-h-11 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Haul it away and start over
            </button>
            <p className="mt-1 text-sm text-soot">
              This opens your texting app with the list filled in. On a computer, copy the list or call {site.phone}.
            </p>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
