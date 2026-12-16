import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-32">
      <p className="font-mono text-xs text-faint">
        <span className="text-copper">404</span> · open circuit
      </p>
      <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">Nothing&apos;s connected here.</h1>
      <p className="mt-4 max-w-prose text-muted">
        This page doesn&apos;t exist, or I moved it. The projects are all on the homepage.
      </p>
      <Link href="/" className="prose-link mt-8 inline-block">
        Back to the homepage
      </Link>
    </section>
  );
}
