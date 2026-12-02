import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname, sep } from "node:path";
import { gzipSync } from "node:zlib";

/** Local-only production-file fixture. The cache and encoding match the documented lab protocol. */
export async function serveBuild(dist, remoteUrl, writeBody = (res, path, body) => res.end(body)) {
  if (remoteUrl) return { url: remoteUrl, async close() {} };
  const mime = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".css": "text/css",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
  };
  const server = createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, "http://localhost").pathname;
      const file = join(
        dist,
        pathname === "/" ? "index.html" : decodeURIComponent(pathname),
      );
      if (!file.startsWith(dist + sep)) throw new Error("Invalid path");
      const extension = extname(file);
      const raw = await readFile(file);
      const compressed =
        /\.(html|js|css|svg)$/.test(file) &&
        /gzip/.test(req.headers["accept-encoding"] || "");
      const body = compressed ? gzipSync(raw) : raw;
      res.writeHead(200, {
        "Content-Type": mime[extension] || "application/octet-stream",
        "Cache-Control":
          extension === ".html" ? "no-cache" : "public, max-age=3600",
        "Content-Length": body.length,
        ...(compressed ? { "Content-Encoding": "gzip" } : {}),
      });
      await writeBody(res, pathname, body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: "http://127.0.0.1:" + server.address().port + "/",
    close: async () => new Promise((resolve) => server.close(resolve)),
  };
}
