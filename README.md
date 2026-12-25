# ChalkPerks

Free v1 directory of verified K-12 teacher discounts, free classroom software tiers, and classroom grants for National and Texas listings.

## Run locally

```bash
npm install
npm run dev
```

## Update the catalog

Edit `data/perks.ts`. Keep official URLs, eligibility, verification method, deadline status, and `last_verified` honest. Do not invent discount amounts or grant deadlines.

## Machine-readable endpoints

- `GET /api/perks`
- `GET /llms.txt`
- `GET /api/mcp`
- `POST /api/mcp` — JSON-RPC MCP server with `search_teacher_perks`, `list_open_grants`, and `get_perk_details`
