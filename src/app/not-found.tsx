import Link from "next/link";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <PageHead title="We hauled this page away">
      <p>The page you wanted isn&apos;t here.</p>
      <Link href="/" className="btn btn-ink mt-6">Go to the home page</Link>
    </PageHead>
  );
}
