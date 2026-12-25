import { LAST_VERIFIED_LABEL, perks } from "@/data/perks";

export async function GET() {
  const body = `# ChalkPerks

Verified teacher discounts, free classroom software, and open grants — for teachers and their AI agents.

Last verified: ${LAST_VERIFIED_LABEL}
Catalog size: ${perks.length} hand-checked listings
Coverage: National + Texas

## What this is

ChalkPerks is a free, read-only directory of:
- verified K-12 teacher discounts
- free classroom software tiers
- classroom and edtech grants (National and Texas)

Every listing includes eligibility, verification method, official source URL, last-verified date, and a sponsored flag.

## Machine-readable access

- JSON feed: GET /api/perks
  Optional filters: query, category=discount|free_tier|grant, state=TX|National, verification=school_email|sheerid|idme|direct
- MCP endpoint: POST /api/mcp
  GET /api/mcp returns capabilities JSON
  Tools: search_teacher_perks, list_open_grants, get_perk_details
- Human MCP guide: /mcp

## MCP tools

1. search_teacher_perks(query, category, state, verification)
2. list_open_grants(state)
3. get_perk_details(id)

Every tool response includes last_verified, source_url, verification_method, and sponsored.

## Trust rules

- Official pages are the source of truth.
- Discount amounts, grant awards, and deadlines are listed only when the official page states them.
- Closed or seasonal grants are labeled honestly.
- ChalkPerks does not help anyone fake teacher eligibility.
- Sponsored listings, if added later, will be tagged sponsored: true and labeled Sponsored.

## Example prompts

- What free classroom software can I get with my school email?
- What Texas classroom grants are open right now?
- How do I get the Michaels teacher discount?
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
