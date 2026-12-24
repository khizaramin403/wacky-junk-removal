import { site } from "@/data/site";
import { ChatIcon, PhoneIcon } from "./icons";

export function ContactButtons({
  tone = "red",
  textLabel = "Text a photo",
  sms = site.sms,
  className = "",
}: {
  tone?: "red" | "white" | "ink";
  textLabel?: string;
  sms?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={site.tel} className={`btn btn-${tone} text-lg`}><PhoneIcon /> Call {site.phone}</a>
      <a href={sms} className="btn btn-line text-lg"><ChatIcon /> {textLabel}</a>
    </div>
  );
}
