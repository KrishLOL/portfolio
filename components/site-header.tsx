import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="font-mono text-sm tracking-tight text-fg hover:text-copper">
          srikrishna<span className="text-faint">.venugopal</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-5 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href} className="hidden sm:block">
                <Link href={item.href} className="hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                className="rounded-[3px] border border-line px-2.5 py-1 font-mono text-xs text-fg hover:border-copper hover:text-copper"
              >
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
