type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "square", "aria-hidden": true } as const;

export const PhoneIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 3h5l2 5-2.500 2a13 13 0 0 0 5.500 5.500l2-2.500 5 2v5c-9.500 1.500-18.500-7.500-17-17Z" strokeLinejoin="round" /></svg>
);
export const ChatIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M3 4h18v13H11l-5 4v-4H3Z" strokeLinejoin="round" /></svg>
);
export const ArrowIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 12h15M13 5.500 19.500 12 13 18.500" /></svg>
);
export const PlusIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M12 4v16M4 12h16" /></svg>
);
export const MinusIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="M4 12h16" /></svg>
);
export const CloseIcon = ({ className = "size-6" }: P) => (
  <svg {...base} className={className}><path d="m5 5 14 14M19 5 5 19" /></svg>
);
export const MenuIcon = ({ className = "size-7" }: P) => (
  <svg {...base} className={className}><path d="M3 7h18M3 13h18M3 19h11" /></svg>
);
export const CheckIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><path d="m4 12.500 5.500 5.500L20 7" /></svg>
);
