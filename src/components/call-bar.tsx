import { site } from "@/data/site";

export function CallBar() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t-4 border-ink bg-ink pb-[env(safe-area-inset-bottom)] font-semibold md:hidden">
      <a href={site.tel} className="grid h-14 place-items-center bg-brand-deep text-white">Call for a quote</a>
      <a href={site.sms} className="grid h-14 place-items-center text-white">Text us</a>
    </div>
  );
}
