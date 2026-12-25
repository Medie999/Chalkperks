"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Directory" },
  { href: "/mcp", label: "MCP Connect" },
  { href: "/sponsors", label: "Sponsors" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="page-shell site-header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">C</span>
          ChalkPerks
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
