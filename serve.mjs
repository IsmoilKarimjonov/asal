// Local preview only. Online the folder "public" works on any static hosting.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".json": "application/json" };
createServer(async (request, response) => {
  const path = normalize(new URL(request.url, "http://x").pathname).replace(/^([/\\]|\.\.)+/, "") || "index.html";
  try {
    const body = await readFile(join(import.meta.dirname, "public", path));
    response.writeHead(200, { "content-type": `${TYPES[extname(path)] ?? "application/octet-stream"}; charset=utf-8`, "cache-control": "no-store" }).end(body);
  } catch { response.writeHead(404).end(); }
}).listen(3620, "127.0.0.1", () => console.log("http://localhost:3620"));
