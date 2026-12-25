import { NextRequest, NextResponse } from "next/server";
import { handleMcpMessage, mcpCapabilities } from "@/lib/mcp";

export const runtime = "nodejs";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version",
};

function withCors(response: NextResponse) {
  Object.entries(CORS_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 204 }));
}

export async function GET(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  const payload = mcpCapabilities();

  if (accept.includes("text/event-stream")) {
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(
          encoder.encode(`event: endpoint\ndata: ${JSON.stringify(payload)}\n\n`),
        );
        controller.close();
      },
    });
    return withCors(
      new NextResponse(stream, {
        status: 200,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
        },
      }),
    );
  }

  return withCors(NextResponse.json(payload));
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return withCors(
      NextResponse.json(
        {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        },
        { status: 400 },
      ),
    );
  }

  const sessionId =
    request.headers.get("mcp-session-id") ?? crypto.randomUUID();

  const respond = (payload: unknown, status = 200) => {
    const response = NextResponse.json(payload, { status });
    response.headers.set("Mcp-Session-Id", sessionId);
    response.headers.set("MCP-Protocol-Version", "2025-03-26");
    return withCors(response);
  };

  if (Array.isArray(body)) {
    const results = body
      .map((item) => handleMcpMessage(item))
      .filter((item) => item !== null);
    if (results.length === 0) {
      return withCors(new NextResponse(null, { status: 202 }));
    }
    return respond(results);
  }

  if (!body || typeof body !== "object") {
    return respond(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid Request" },
      },
      400,
    );
  }

  const result = handleMcpMessage(body as Record<string, unknown>);
  if (result === null) {
    const response = new NextResponse(null, { status: 202 });
    response.headers.set("Mcp-Session-Id", sessionId);
    return withCors(response);
  }

  return respond(result);
}
