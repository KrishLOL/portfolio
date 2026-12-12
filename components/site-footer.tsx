import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 font-mono text-xs text-faint sm:grid-cols-3 md:px-8">
        <div>
          <p className="text-fg">{site.name}</p>
          <p className="mt-1">© 2026 · Last updated {site.lastUpdated}</p>
        </div>
        <ul className="space-y-0.5">
          <li><Link href="/#projects" className="inline-block py-1 hover:text-copper">Projects</Link></li>
          <li><Link href="/lab/" className="inline-block py-1 hover:text-copper">Lab</Link></li>
          <li><Link href="/about/" className="inline-block py-1 hover:text-copper">About</Link></li>
        </ul>
        <ul className="space-y-0.5">
          <li><a href={`mailto:${site.email}`} className="inline-block py-1 hover:text-copper">{site.email}</a></li>
          <li><a href={site.github} className="inline-block py-1 hover:text-copper">GitHub</a></li>
          <li><a href={site.linkedin} className="inline-block py-1 hover:text-copper">LinkedIn</a></li>
        </ul>
      </div>
    </footer>
  );
}
