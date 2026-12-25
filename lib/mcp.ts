import { getPerkById, LAST_VERIFIED } from "@/data/perks";
import {
  filterPerks,
  listOpenGrants,
  publicPerk,
  type CatalogFilters,
} from "@/lib/catalog";

export const MCP_PROTOCOL_VERSIONS = [
  "2025-11-25",
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
] as const;

export const MCP_SERVER_INFO = {
  name: "chalkperks",
  version: "1.0.0",
};

type JsonRpcId = string | number | null;

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown>;
};

const TOOLS = [
  {
    name: "search_teacher_perks",
    description:
      "Search verified K-12 teacher discounts, free classroom software tiers, and classroom grants. Optional filters: query, category (discount | free_tier | grant), state (TX or National), verification (school_email | sheerid | idme | direct).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Free-text search across names, benefits, and eligibility." },
        category: {
          type: "string",
          enum: ["discount", "free_tier", "grant"],
          description: "Limit results to discounts, free software tiers, or grants.",
        },
        state: {
          type: "string",
          description: "TX or National. TX returns Texas listings plus National listings available in Texas.",
        },
        verification: {
          type: "string",
          enum: ["school_email", "sheerid", "idme", "direct"],
          description: "Filter by verification method.",
        },
      },
    },
  },
  {
    name: "list_open_grants",
    description:
      "List classroom grants and rolling classroom-funding programs that are currently open. Optional state filter: TX or National.",
    inputSchema: {
      type: "object",
      properties: {
        state: {
          type: "string",
          description: "Optional. TX or National.",
        },
      },
    },
  },
  {
    name: "get_perk_details",
    description: "Get the full verified record for one catalog entry by id.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Catalog id, such as canva-education." },
      },
      required: ["id"],
    },
  },
];

function rpcResult(id: JsonRpcId, result: unknown) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id: JsonRpcId, code: number, message: string) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function toolText(payload: unknown) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
    structuredContent: payload,
  };
}

function callTool(name: string, args: Record<string, unknown>) {
  if (name === "search_teacher_perks") {
    const filters: CatalogFilters = {
      query: asString(args.query),
      category: asString(args.category),
      state: asString(args.state),
      verification: asString(args.verification),
    };
    const results = filterPerks(filters).map(publicPerk);
    return toolText({
      last_verified: LAST_VERIFIED,
      count: results.length,
      filters,
      results,
    });
  }

  if (name === "list_open_grants") {
    const state = asString(args.state);
    const results = listOpenGrants(state).map(publicPerk);
    return toolText({
      last_verified: LAST_VERIFIED,
      count: results.length,
      state: state ?? null,
      note: "Includes grants marked open and rolling classroom-funding programs. Closed or seasonal listings are omitted.",
      results,
    });
  }

  if (name === "get_perk_details") {
    const id = asString(args.id);
    if (!id) {
      return {
        isError: true,
        ...toolText({ error: "id is required", last_verified: LAST_VERIFIED }),
      };
    }
    const perk = getPerkById(id);
    if (!perk) {
      return {
        isError: true,
        ...toolText({
          error: `No perk found for id "${id}"`,
          last_verified: LAST_VERIFIED,
        }),
      };
    }
    return toolText(publicPerk(perk));
  }

  return null;
}

export function handleMcpMessage(message: JsonRpcRequest | Record<string, unknown>) {
  const request = message as JsonRpcRequest;
  const id = (request.id ?? null) as JsonRpcId;
  const method = request.method;

  if (request.jsonrpc && request.jsonrpc !== "2.0") {
    return rpcError(id, -32600, "jsonrpc must be 2.0");
  }

  if (!method) {
    return rpcError(id, -32600, "method is required");
  }

  if (method === "initialize") {
    const requested = asString(request.params?.protocolVersion);
    const protocolVersion = MCP_PROTOCOL_VERSIONS.includes(
      requested as (typeof MCP_PROTOCOL_VERSIONS)[number],
    )
      ? requested
      : "2025-03-26";

    return rpcResult(id, {
      protocolVersion,
      capabilities: {
        tools: { listChanged: false },
      },
      serverInfo: MCP_SERVER_INFO,
      instructions:
        "ChalkPerks is a free, read-only catalog of verified K-12 teacher discounts, free classroom software tiers, and classroom grants. Every tool response includes last_verified, source_url, verification_method, and sponsored.",
    });
  }

  if (method === "notifications/initialized" || method === "initialized") {
    return null;
  }

  if (method === "ping") {
    return rpcResult(id, {});
  }

  if (method === "tools/list") {
    return rpcResult(id, { tools: TOOLS });
  }

  if (method === "tools/call") {
    const name = asString(request.params?.name);
    const args =
      request.params?.arguments && typeof request.params.arguments === "object"
        ? (request.params.arguments as Record<string, unknown>)
        : {};
    if (!name) {
      return rpcError(id, -32602, "tools/call requires params.name");
    }
    const result = callTool(name, args);
    if (!result) {
      return rpcError(id, -32601, `Unknown tool: ${name}`);
    }
    return rpcResult(id, result);
  }

  if (method.startsWith("notifications/")) {
    return null;
  }

  return rpcError(id, -32601, `Method not found: ${method}`);
}

export function mcpCapabilities() {
  return {
    name: "ChalkPerks",
    description:
      "Free read-only MCP server for verified K-12 teacher discounts, free classroom software tiers, and open classroom grants.",
    protocol: "MCP JSON-RPC 2.0 over Streamable HTTP",
    endpoint: "/api/mcp",
    methods: ["initialize", "notifications/initialized", "tools/list", "tools/call", "ping"],
    tools: TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
    })),
    json_feed: "/api/perks",
    llms_txt: "/llms.txt",
    last_verified: LAST_VERIFIED,
    read_only: true,
  };
}
