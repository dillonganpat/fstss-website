import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export default function NotFound() {
  return (
    <>
      <PageHeading title="Page not found" intro="That page doesn't exist. Try the home page or the events list." />
      <div className="flex gap-3">
        <Link href="/" className="rounded-lg bg-ink px-6 py-3 font-semibold text-white hover:bg-ink/85">
          Back to home
        </Link>
        <Link href="/events/" className="rounded-lg border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-white">
          See events
        </Link>
      </div>
    </>
  );
}
