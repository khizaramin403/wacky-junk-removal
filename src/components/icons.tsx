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
export const FacebookIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}><path d="M13.700 22v-8.600h2.900l.5-3.500h-3.400V7.700c0-1 .4-1.700 1.800-1.700h1.800V2.800C16.900 2.700 16 2.600 15 2.600c-2.900 0-4.900 1.700-4.900 4.800v2.500H7v3.500h3.100V22Z" /></svg>
);
export const InstagramIcon = ({ className = "size-5" }: P) => (
  <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.200" /><circle cx="17.200" cy="6.800" r="1.200" fill="currentColor" stroke="none" /></svg>
);
export const GoogleIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className={className}><path d="M18.500 6A8.500 8.500 0 1 0 20.500 12H12.500" /></svg>
);
