import { site } from "@/data/site";

export function QuoteBand({ title = "Got something that needs to go?" }: { title?: string }) {
  return (
    <section className="bg-brand">
      <div className="wrap flex flex-col gap-7 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="h2 max-w-[16ch] text-white">{title}</h2>
          <p className="mt-3 text-lg font-medium text-ink">Quotes are free. Open {site.hours}.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={site.tel} className="btn btn-ink text-lg">Call {site.phone}</a>
          <a href={site.sms} className="btn btn-white text-lg">Text us a photo</a>
        </div>
      </div>
    </section>
  );
}
