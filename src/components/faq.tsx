import type { FaqItem } from "@/data/faqs";
import { ContactButtons } from "./contact-buttons";
import { PlusIcon } from "./icons";

export function FaqSection({ items, title = "Before you call", className = "" }: { items: FaqItem[]; title?: string; className?: string }) {
  return (
    <section className={`section ${className}`}>
      <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="d2">{title}</h2>
          <p className="lead mt-5 max-w-[34ch] text-mute">Something else on your mind? We answer the phone from 8 to 7, every day.</p>
          <ContactButtons className="mt-7 lg:flex-col lg:items-start" textLabel="Text a question" />
        </div>
        <div className="border-t border-ink">
          {items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="faq border-b border-ink/20">
              <summary className="flex items-center justify-between gap-6 py-3.5 text-base font-medium tracking-[-0.01em] md:text-[1.0625rem]">
                {f.q}
                <PlusIcon className="faq-x size-5 shrink-0 text-brand transition-transform duration-300" />
              </summary>
              <p className="lead max-w-[56ch] pb-7 text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
