export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-brand">
      <div className="wrap py-12 md:py-20">
        <h1 className="h1 max-w-[17ch] text-white">{title}</h1>
        <div className="mt-5 max-w-[58ch] text-lg font-medium leading-relaxed text-ink md:text-xl">{children}</div>
      </div>
    </section>
  );
}
