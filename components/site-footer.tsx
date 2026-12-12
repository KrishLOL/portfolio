import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-faint sm:flex-row sm:justify-between md:px-8">
        <p>© 2026 {site.name}</p>
        <p>Last updated {site.lastUpdated}</p>
      </div>
    </footer>
  );
}
