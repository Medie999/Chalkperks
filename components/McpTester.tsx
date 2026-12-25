"use client";

import { useEffect, useState } from "react";

const samples = {
  initialize: {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "chalkperks-tester", version: "1.0.0" },
    },
  },
  list: {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
  },
  search: {
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "search_teacher_perks",
      arguments: {
        query: "classroom software",
        category: "free_tier",
        verification: "school_email",
      },
    },
  },
  grants: {
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: {
      name: "list_open_grants",
      arguments: { state: "TX" },
    },
  },
  details: {
    jsonrpc: "2.0",
    id: 5,
    method: "tools/call",
    params: {
      name: "get_perk_details",
      arguments: { id: "canva-education" },
    },
  },
};

export function McpTester() {
  const [requestText, setRequestText] = useState(
    JSON.stringify(samples.search, null, 2),
  );
  const [responseText, setResponseText] = useState(
    "Run a sample request to preview a live MCP response.",
  );
  const [busy, setBusy] = useState(false);

  const [endpoint, setEndpoint] = useState("/api/mcp");

  useEffect(() => {
    setEndpoint(`${window.location.origin}/api/mcp`);
  }, []);

  async function run(payload?: unknown) {
    setBusy(true);
    try {
      const body = payload ?? JSON.parse(requestText);
      if (payload) setRequestText(JSON.stringify(payload, null, 2));
      const response = await fetch("/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      });
      const text = await response.text();
      try {
        setResponseText(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        setResponseText(text || `${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResponseText(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel stack">
      <div>
        <h2>Live MCP tester</h2>
        <p className="lede">
          These buttons call the real read-only endpoint at <code>{endpoint}</code>.
        </p>
      </div>
      <div className="pills">
        <button className="pill" type="button" onClick={() => run(samples.initialize)}>
          initialize
        </button>
        <button className="pill" type="button" onClick={() => run(samples.list)}>
          tools/list
        </button>
        <button className="pill" type="button" onClick={() => run(samples.search)}>
          search_teacher_perks
        </button>
        <button className="pill" type="button" onClick={() => run(samples.grants)}>
          list_open_grants
        </button>
        <button className="pill" type="button" onClick={() => run(samples.details)}>
          get_perk_details
        </button>
      </div>
      <label className="filter-label" htmlFor="mcp-request">
        JSON-RPC request
      </label>
      <textarea
        id="mcp-request"
        className="search-input"
        rows={12}
        value={requestText}
        onChange={(event) => setRequestText(event.target.value)}
      />
      <button className="button" type="button" onClick={() => run()} disabled={busy}>
        {busy ? "Calling…" : "Send request"}
      </button>
      <pre className="code-block">{responseText}</pre>
    </section>
  );
}
