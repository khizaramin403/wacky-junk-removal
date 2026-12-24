import Link from "next/link";

export default function NotFound() {
  return (
    <section className="on-dark relative overflow-hidden bg-studio text-white">
      <div aria-hidden="true" className="diamond absolute -right-32 top-0 w-[48rem] opacity-20" />
      <div className="wrap relative flex min-h-[80svh] flex-col justify-center py-32">
        <h1 className="d1 max-w-[10ch]">We already hauled this page away</h1>
        <p className="lead mt-6 max-w-[40ch] text-white/85">There&apos;s nothing at this address. The home page is still standing.</p>
        <Link href="/" className="btn btn-red mt-8 self-start">Go to the home page</Link>
      </div>
    </section>
  );
}
