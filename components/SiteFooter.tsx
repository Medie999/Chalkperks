import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer-inner">
        <p>ChalkPerks is a free, read-only directory. Official pages are the source of truth.</p>
        <p>
          <Link href="/llms.txt">llms.txt</Link>
          {" · "}
          <Link href="/api/perks">JSON feed</Link>
          {" · "}
          <Link href="/mcp">MCP</Link>
        </p>
      </div>
    </footer>
  );
}
