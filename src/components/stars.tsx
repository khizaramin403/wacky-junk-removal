import { site } from "@/data/site";

export function GoogleMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.500 13.700 17.700 9.500 24 9.500z" />
      <path fill="#4285F4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.200 5.500-4.700 7.200l7.700 6C44.400 38 47 31.800 47 24.500z" />
      <path fill="#FBBC05" d="M10.500 28.600c-.5-1.400-.8-3-.8-4.600s.3-3.200.8-4.600l-8-6.200C.900 16.500 0 20.100 0 24s.9 7.500 2.600 10.800l7.900-6.200z" />
      <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.500-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z" />
    </svg>
  );
}

export function Stars({ className = "h-4 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 20" className={className} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 20})`} fill="#fbbc05" d="m10 1 2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L10 15l-5.600 3.200 1.300-6.300L1 7.600l6.300-.7z" />
      ))}
    </svg>
  );
}

export function Rating({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.google}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="grid size-11 place-items-center rounded-full bg-white"><GoogleMark /></span>
      <span className="leading-tight">
        <span className="flex items-center gap-2 font-medium">{site.rating} <Stars /></span>
        <span className="text-[0.95rem] underline-offset-4 group-hover:underline">{site.reviewCount} Google reviews</span>
      </span>
    </a>
  );
}
