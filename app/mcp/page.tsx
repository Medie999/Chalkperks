import { CopyButton } from "@/components/CopyButton";
import { EndpointCopy } from "@/components/EndpointCopy";
import { McpTester } from "@/components/McpTester";

const prompts = [
  "What free classroom software can I get with my school email?",
  "What Texas classroom grants are open right now?",
  "How do I get the Michaels teacher discount?",
];

export default function McpPage() {
  return (
    <div className="stack" style={{ paddingTop: 36 }}>
      <section>
        <p className="eyebrow">Free read-only connector</p>
        <h1 className="page-title">Connect ChalkPerks to your AI assistant.</h1>
        <p className="lede">
          Teachers can add ChalkPerks as a free, read-only MCP connector in Grok Bot,
          Claude, or ChatGPT. The server only reads the public catalog. It cannot
          change listings, collect teacher documents, or verify eligibility.
        </p>
      </section>

      <section className="panel">
        <h2>Endpoint URL</h2>
        <p className="lede">
          Paste this full URL into Grok Bot, Claude, or ChatGPT when you add a
          custom MCP connector.
        </p>
        <EndpointCopy />
      </section>

      <section className="panel">
        <h2>How to connect</h2>
        <ol className="lede">
          <li>
            <strong>Grok Bot:</strong> open connector or MCP settings, add a custom
            remote server, and paste the ChalkPerks MCP URL.
          </li>
          <li>
            <strong>Claude:</strong> add a custom connector or MCP server and use the
            same URL. Choose the read-only tools if Claude asks which tools to allow.
          </li>
          <li>
            <strong>ChatGPT:</strong> add a custom connector / MCP server with the
            ChalkPerks URL, then ask one of the example prompts below.
          </li>
        </ol>
      </section>

      <section className="panel">
        <h2>Example prompts</h2>
        <div className="prompt-list">
          {prompts.map((prompt) => (
            <div key={prompt} className="copy-row" style={{ background: "#fff", color: "inherit" }}>
              <span>{prompt}</span>
              <CopyButton value={prompt} />
            </div>
          ))}
        </div>
      </section>

      <McpTester />
    </div>
  );
}
