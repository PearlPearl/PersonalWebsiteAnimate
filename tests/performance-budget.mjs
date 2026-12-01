// A conservative, network-independent bound on scripts and galaxy art. Browser tests
// measure the actual asset selection, cache behavior and transfer at each viewport.
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { resolve, extname, relative, join } from "node:path";
import { gzipSync } from "node:zlib";
const dist = resolve(process.env.DIST_DIR || "dist");
async function tree(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((e) =>
        e.isDirectory() ? tree(join(dir, e.name)) : [join(dir, e.name)],
      ),
    )
  ).flat();
}
const files = await tree(dist);
const scripts = files.filter((f) => extname(f) === ".js");
const galaxy = files.filter((f) => relative(dist, f).startsWith("galaxy/"));
async function sizes(paths) {
  let raw = 0,
    gzip = 0;
  for (const path of paths) {
    const body = await readFile(path);
    raw += body.length;
    gzip += gzipSync(body).length;
  }
  return { raw, gzip };
}
const js = await sizes(scripts),
  art = await sizes(galaxy);
assert.ok(
  js.raw > 0 && galaxy.length > 0,
  "Build must contain compiled scripts and galaxy art",
);
assert.ok(
  js.gzip < 200_000,
  "All emitted JS gzip must stay below the 200,000 B initial script allowance",
);
assert.ok(
  art.raw + js.gzip < 5_000_000,
  "All galaxy art and JS must fit the 5,000,000 B deferred allowance",
);
console.log(
  JSON.stringify(
    {
      scripts: {
        files: scripts.map((f) => relative(dist, f)),
        allRaw: js.raw,
        allGzip: js.gzip,
      },
      galaxyAssets: { files: galaxy.length, stored: art.raw },
      maxDeferredArtPlusAllGzipJS: art.raw + js.gzip,
    },
    null,
    2,
  ),
);
console.log(
  "Cold initial transfer and observed resource order are measured by the browser performance lab.",
);
