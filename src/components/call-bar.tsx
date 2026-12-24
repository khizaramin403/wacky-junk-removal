import { site } from "@/data/site";
import { ChatIcon, PhoneIcon } from "./icons";

export function CallBar() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-ink pb-[env(safe-area-inset-bottom)] font-semibold text-white md:hidden">
      <a href={site.tel} className="flex h-14 items-center justify-center gap-2.5 bg-brand"><PhoneIcon /> Call now</a>
      <a href={site.sms} className="flex h-14 items-center justify-center gap-2.5"><ChatIcon /> Text us</a>
    </div>
  );
}
