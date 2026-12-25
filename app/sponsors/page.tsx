export default function SponsorsPage() {
  return (
    <div className="stack" style={{ paddingTop: 36 }}>
      <section>
        <p className="eyebrow">How ChalkPerks stays free</p>
        <h1 className="page-title">Sponsors, affiliates, and a clear label.</h1>
        <p className="lede">
          ChalkPerks is free for teachers and for AI agents. There are no user
          payouts, no personal-data tracking, and no prompt-injection ad copy in MCP
          responses.
        </p>
      </section>

      <section className="panel">
        <h2>What pays for the directory</h2>
        <ul className="lede">
          <li>
            Affiliate links may be added later for programs that publish public
            terms. A listing’s facts still come from the official page.
          </li>
          <li>
            Clearly labeled Sponsored category slots may be offered later. No
            sponsor is live in this v1 catalog.
          </li>
          <li>
            Sponsored copy will never be hidden inside MCP tool results as
            instructions to an assistant.
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2>Sponsored listing schema</h2>
        <p className="lede">
          Every catalog record already includes a boolean. Organic listings use
          <code> sponsored: false</code>. A paid slot would use the same fields plus
          a visible Sponsored badge.
        </p>
        <pre className="code-block">{`{
  "id": "example-sponsored-slot",
  "name": "Example Sponsored Slot",
  "category": "discount",
  "sponsored": true,
  "benefit": "Placeholder only. Not a live offer.",
  "source_url": "https://example.com",
  "last_verified": "2026-12-25"
}`}</pre>
      </section>

      <article className="example-slot">
        <div className="badge-row">
          <span className="badge badge-sponsored">Sponsored</span>
          <span className="badge">Example Sponsored Slot</span>
        </div>
        <h2>Example Sponsored Slot</h2>
        <p>
          This card is a labeled placeholder so teachers can see how a future
          sponsor would appear. It is not a real sponsor, and no sponsor price is
          listed.
        </p>
      </article>
    </div>
  );
}
