"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { site, smsWith } from "@/data/site";
import { ChatIcon, MinusIcon, PlusIcon } from "./icons";

const items = [
  ["Couch", "couch", "couches"],
  ["Mattress", "mattress", "mattresses"],
  ["Fridge or freezer", "fridge or freezer", "fridges or freezers"],
  ["Washer or dryer", "washer or dryer", "washers or dryers"],
  ["Dresser", "dresser", "dressers"],
  ["Hot tub", "hot tub", "hot tubs"],
  ["Pile of boxes", "pile of boxes", "piles of boxes"],
  ["Roll of carpet", "roll of carpet", "rolls of carpet"],
  ["Pile of branches", "pile of branches", "piles of branches"],
  ["Pile of lumber", "pile of lumber", "piles of lumber"],
  ["Old shed", "old shed", "old sheds"],
  ["Whole garage", "garage clean-out", "garage clean-outs"],
] as const;
const whens = ["As soon as you can", "This week", "I'm flexible"];

/** Tap what needs to go and it writes the text message for you. */
export function QuoteBuilder({ detailed = false }: { detailed?: boolean }) {
  const [count, setCount] = useState<Record<string, number>>({});
  const [when, setWhen] = useState("");
  const [where, setWhere] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  const picked = items.filter(([k]) => count[k]);
  const lines = [
    "Hi, I'd like a free junk removal quote.",
    ...picked.map(([k, one, many]) => `${count[k]} ${count[k] > 1 ? many : one}`),
    ...(when ? [`When: ${when}`] : []),
    ...(where.trim() ? [`Address: ${where.trim()}`] : []),
    ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
  ];
  const message = lines.join("\n");

  function bump(k: string, by: number) {
    setCopied("");
    setCount((c) => ({ ...c, [k]: Math.min(20, Math.max(0, (c[k] ?? 0) + by)) }));
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {items.map(([k]) => {
              const n = count[k] ?? 0;
              return (
                <li key={k} className={`flex min-h-16 lg:min-h-14 flex-col rounded-[3px] justify-between transition-colors ${n ? "bg-white text-ink" : "bg-white/10"}`}>
                  <button type="button" onClick={() => bump(k, 1)} aria-label={`Add ${k.toLowerCase()}`} className="flex flex-1 items-start justify-between gap-2 p-3 text-left font-medium leading-tight">
                    {k}
                    {!n && <PlusIcon className="size-4 shrink-0" />}
                  </button>
                  {n > 0 && (
                    <div className="on-light flex items-center justify-between px-1.5 pb-1.5">
                      <button type="button" onClick={() => bump(k, -1)} aria-label={`Remove one ${k.toLowerCase()}`} className="grid size-11 place-items-center hover:bg-fog"><MinusIcon /></button>
                      <span className="text-xl font-medium tabular-nums leading-none">{n}</span>
                      <button type="button" onClick={() => bump(k, 1)} aria-label={`Add another ${k.toLowerCase()}`} className="grid size-11 place-items-center hover:bg-fog"><PlusIcon /></button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <fieldset className="mt-6">
            <legend className="font-medium">When do you need it gone?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {whens.map((w) => (
                <button key={w} type="button" aria-pressed={when === w} onClick={() => { setCopied(""); setWhen(when === w ? "" : w); }} className="min-h-11 rounded-[3px] bg-white/10 px-5 font-medium transition-colors hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-ink">
                  {w}
                </button>
              ))}
            </div>
          </fieldset>
          {detailed && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 font-medium">
                Pickup address
                <input value={where} onChange={(e) => { setCopied(""); setWhere(e.target.value); }} autoComplete="street-address" className="field font-normal" />
              </label>
              <label className="grid gap-2 font-medium">
                Anything else we should know
                <input value={notes} onChange={(e) => { setCopied(""); setNotes(e.target.value); }} placeholder="Stairs, gate code, best day" className="field font-normal" />
              </label>
            </div>
          )}
        </div>

        <div className="on-light flex flex-col self-start bg-white p-5 text-ink lg:sticky lg:top-28">
          <p className="border-b border-ink/15 pb-3 text-center font-medium">To: {site.phone}</p>
          <div className="flex min-h-40 lg:min-h-32 flex-col items-end justify-end gap-1.5 py-4">
            <AnimatePresence initial={false} mode="popLayout">
              {lines.map((l, i) => (
                <motion.p
                  layout
                  key={i === 0 ? "hi" : l.replace(/^\d+ /, "").slice(0, 8)}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="max-w-[88%] origin-bottom-right rounded-2xl bg-studio px-4 py-2 text-white [overflow-wrap:anywhere]"
                >
                  {l}
                </motion.p>
              ))}
            </AnimatePresence>
          </div>
          <a href={smsWith(message)} className="btn btn-red"><ChatIcon /> Send as a text</a>
          <button type="button" onClick={copy} className="btn btn-line mt-2">{copied === "yes" ? "Copied" : "Copy the message"}</button>
          <p aria-live="polite" className="mt-3 text-[0.9rem] leading-snug text-mute">
            {copied === "no" ? `Copying was blocked. Call ${site.phone} instead.` : "Send opens your own texting app. On a computer, copy the message or give us a call."}
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
