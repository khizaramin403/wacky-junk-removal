// Simple drawings for the trailer loader. `w` is the drawn width in pixels.
export type JunkId =
  | "couch" | "mattress" | "fridge" | "washer" | "dresser"
  | "boxes" | "hottub" | "carpet" | "branches" | "lumber";

export const junk: Record<JunkId, { one: string; many: string; w: number; h: number; art: React.ReactNode }> = {
  couch: { one: "couch", many: "couches", w: 104, h: 50, art: (<>
    <rect x="10" y="4" width="84" height="32" rx="7" fill="#7f9c8c" /><path d="M52 6v24" stroke="#5f7a6c" strokeWidth="2" />
    <rect x="2" y="18" width="18" height="26" rx="6" fill="#95b2a1" /><rect x="84" y="18" width="18" height="26" rx="6" fill="#95b2a1" />
    <rect x="18" y="28" width="68" height="14" rx="3" fill="#a9c4b4" /><path d="M10 44v6M94 44v6" stroke="#3b2a20" strokeWidth="4" /></>) },
  mattress: { one: "mattress", many: "mattresses", w: 112, h: 24, art: (<>
    <rect x="1" y="1" width="110" height="22" rx="6" fill="#f3efe6" /><path d="M2 8h108M2 16h108" stroke="#8fb0cf" strokeWidth="2.500" /></>) },
  fridge: { one: "fridge", many: "fridges", w: 42, h: 78, art: (<>
    <rect x="1" y="1" width="40" height="74" rx="4" fill="#e4e7ea" /><path d="M1 28h40" stroke="#9aa3ab" strokeWidth="2" />
    <path d="M8 12v10M8 34v18" stroke="#6d767e" strokeWidth="3.500" strokeLinecap="round" /><path d="M6 75v3M36 75v3" stroke="#444" strokeWidth="4" /></>) },
  washer: { one: "washer or dryer", many: "washers or dryers", w: 48, h: 54, art: (<>
    <rect x="1" y="1" width="46" height="52" rx="4" fill="#fff" /><path d="M1 13h46" stroke="#b7bec4" strokeWidth="2" />
    <circle cx="24" cy="33" r="14" fill="#c9d3da" /><circle cx="24" cy="33" r="9" fill="#4f6373" /><circle cx="9" cy="7" r="2.500" fill="#da4444" /></>) },
  dresser: { one: "dresser", many: "dressers", w: 64, h: 52, art: (<>
    <rect x="1" y="1" width="62" height="46" rx="2" fill="#b3763f" /><path d="M1 16h62M1 32h62M32 16v31" stroke="#7d4d24" strokeWidth="2" />
    <path d="M28 9h8M12 24h8M44 24h8M12 40h8M44 40h8" stroke="#ffcc00" strokeWidth="3" /><path d="M6 47v5M58 47v5" stroke="#7d4d24" strokeWidth="4" /></>) },
  boxes: { one: "stack of boxes", many: "stacks of boxes", w: 62, h: 62, art: (<>
    <rect x="1" y="29" width="34" height="32" fill="#c99a5b" /><rect x="35" y="37" width="26" height="24" fill="#b98848" /><rect x="8" y="3" width="30" height="26" fill="#dbb074" />
    <path d="M18 29v32M48 37v24M23 3v26" stroke="#f0dcb6" strokeWidth="4" /></>) },
  hottub: { one: "hot tub", many: "hot tubs", w: 104, h: 46, art: (<>
    <path d="M4 12h96l-5 34H9z" fill="#8a5a34" /><path d="M24 14l2 30M44 14l1 30M62 14l-1 30M80 14l-2 30" stroke="#6b4324" strokeWidth="2" />
    <rect x="0" y="4" width="104" height="11" rx="5" fill="#dfe6ea" /><path d="M14 4q8-6 16 0t16 0 16 0 16 0 12 0" fill="#69b6d6" /></>) },
  carpet: { one: "roll of carpet", many: "rolls of carpet", w: 108, h: 28, art: (<>
    <rect x="12" y="1" width="94" height="26" rx="13" fill="#9c5a78" /><circle cx="14" cy="14" r="13" fill="#c98aa5" />
    <path d="M14 14m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 3-9" fill="none" stroke="#7c4059" strokeWidth="2.500" /></>) },
  branches: { one: "pile of branches", many: "piles of branches", w: 88, h: 44, art: (<>
    <path d="M4 42 60 12M14 42 84 22M30 42 40 6M50 42 74 8" stroke="#6b4a2c" strokeWidth="5" strokeLinecap="round" />
    <g fill="#5f8f3e"><circle cx="62" cy="11" r="9" /><circle cx="40" cy="8" r="8" /><circle cx="78" cy="20" r="9" /><circle cx="24" cy="26" r="7" /><circle cx="76" cy="7" r="6" /></g></>) },
  lumber: { one: "pile of lumber", many: "piles of lumber", w: 116, h: 32, art: (<>
    <rect x="0" y="22" width="112" height="9" fill="#c08a4e" /><rect x="6" y="12" width="110" height="9" fill="#d8a566" /><rect x="14" y="2" width="92" height="9" fill="#b47c40" />
    <path d="M8 26.500h4M100 26.500h4M14 16.500h4M22 6.500h4" stroke="#5b3a1a" strokeWidth="3" /></>) },
};

export function JunkArt({ id, scale = 1 }: { id: JunkId; scale?: number }) {
  const j = junk[id];
  return (
    <svg viewBox={`0 0 ${j.w} ${j.h}`} width={j.w * scale} height={j.h * scale} aria-hidden="true" className="block">
      {j.art}
    </svg>
  );
}
