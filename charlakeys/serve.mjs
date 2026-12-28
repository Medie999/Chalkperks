import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const cleaned = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  return join(root, cleaned);
}

async function resolveFile(urlPath) {
  if (urlPath === "/" || urlPath === "/index.html") {
    return join(root, "index.html");
  }
  if (urlPath === "/privacy" || urlPath === "/privacy/" || urlPath === "/privacy.html") {
    return join(root, "privacy.html");
  }

  const candidate = safePath(urlPath);
  try {
    const info = await stat(candidate);
    if (info.isDirectory()) {
      const indexFile = join(candidate, "index.html");
      await stat(indexFile);
      return indexFile;
    }
    if (info.isFile()) return candidate;
  } catch {
    return null;
  }
  return null;
}

const server = createServer(async (req, res) => {
  try {
    const urlPath = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`).pathname;
    const file = await resolveFile(urlPath);
    if (!file) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const body = await readFile(file);
    const type = types[extname(file)] || "application/octet-stream";
    res.writeHead(200, {
      "content-type": type,
      "cache-control": "no-cache",
    });
    res.end(body);
  } catch (error) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end("Server error");
  }
});

server.listen(port, host, () => {
  console.log(`CharlaKeys site listening on http://${host}:${port}`);
});
