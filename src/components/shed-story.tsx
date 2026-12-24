"use client";

import { useState } from "react";
import { Photo } from "./photo";

const stages = [
  { id: 29, label: "Standing", text: "An old shed taking up the yard." },
  { id: 30, label: "Siding off", text: "The siding comes off first." },
  { id: 31, label: "Bare frame", text: "Then it's down to the frame." },
  { id: 32, label: "Gone", text: "The shed is hauled away and the lawn is clear." },
];

export function ShedStory() {
  const [i, setI] = useState(0);
  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[5px] bg-soot">
        {stages.map((s, n) => (
          <div
            key={s.id}
            aria-hidden={n !== i}
            className="absolute inset-0 transition-opacity duration-300"
            style={{ opacity: n <= i ? 1 : 0 }}
          >
            <Photo id={s.id} sizes="(min-width: 768px) 560px, 92vw" />
          </div>
        ))}
      </div>
      <div>
        <h2 className="h2">One shed, from standing to gone</h2>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
          These four photos are from one of our own jobs. Drag the slider to take the shed down.
        </p>
        <input
          type="range"
          min={0}
          max={3}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label="Demolition stage"
          aria-valuetext={stages[i].label}
          className="scrub mt-7"
        />
        <div className="flex justify-between text-sm sm:text-base">
          {stages.map((s, n) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setI(n)}
              className={`min-h-11 ${n === i ? "font-bold" : "text-soot/80 hover:underline"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-14 text-lg font-medium">{stages[i].text}</p>
      </div>
    </div>
  );
}
