"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Monogram } from "./monogram";

const nav = [
  { label: "Projects", href: "/#projects", match: "/projects" },
  { label: "Lab", href: "/lab/", match: "/lab" },
  { label: "About", href: "/about/", match: "/about" },
  { label: "Contact", href: "/#contact", match: "#" },
];

export function SiteHeader({ email }: { email: string }) {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Srikrishna Venugopal, home">
          <Monogram className="h-7 w-7 shrink-0" />
          <span className="text-[0.95rem] font-semibold tracking-[-0.01em] text-fg transition-colors duration-200 group-hover:text-copper">
            Srikrishna Venugopal
          </span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm text-muted">
            {nav.map((item) => {
              const current = pathname.startsWith(item.match);
              return (
                <li key={item.href} className="hidden md:block">
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative rounded-[3px] px-3 py-1.5 transition-colors hover:text-fg ${current ? "text-fg" : ""}`}
                  >
                    {item.label}
                    {current ? <span aria-hidden="true" className="absolute inset-x-3 -bottom-[13px] h-px bg-copper" /> : null}
                  </Link>
                </li>
              );
            })}
            <li className="ml-2">
              <a
                href={`mailto:${email}`}
                className="rounded-[3px] border border-line px-2.5 py-1 font-mono text-xs text-fg transition-colors hover:border-copper hover:text-copper"
              >
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <nav aria-label="Main, mobile" className="border-t border-line/70 md:hidden">
        <ul className="mx-auto flex h-10 max-w-7xl items-center justify-between px-3 font-mono text-xs text-muted">
          {nav.map((item) => {
            const current = pathname.startsWith(item.match);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`relative block px-2 py-2.5 transition-colors hover:text-fg ${current ? "text-fg" : ""}`}
                >
                  {item.label}
                  {current ? <span aria-hidden="true" className="absolute inset-x-2 -bottom-px h-px bg-copper" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
