import { NextRequest, NextResponse } from "next/server";
import { LAST_VERIFIED } from "@/data/perks";
import { filterPerks, publicPerk } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const results = filterPerks({
    query: params.get("query") ?? params.get("q") ?? undefined,
    category: params.get("category") ?? undefined,
    state: params.get("state") ?? params.get("region") ?? undefined,
    verification: params.get("verification") ?? undefined,
  }).map(publicPerk);

  return NextResponse.json(
    {
      name: "ChalkPerks",
      last_verified: LAST_VERIFIED,
      count: results.length,
      results,
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}
