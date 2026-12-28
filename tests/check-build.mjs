import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const baseline = process.argv[2];
const read = (file) => readFileSync(file, "utf8");
const list = (file) => Object.keys(JSON.parse(read(file)).routes).sort();
const routes = list(".next/prerender-manifest.json");
if (baseline) assert.deepEqual(routes, list(join(baseline, "routes.json")));

// Ignore hydration data and hashes generated from the location of article.module.css.
function content(html) {
  const seo =
    html.match(
      /<title>.*?<\/title>|<meta name="(?:description|robots)"[^>]*>|<link rel="(?:canonical|icon)"[^>]*>/g,
    ) ?? [];
  const body = html
    .slice(html.indexOf("<body"))
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/(article_\w+?__)[\w-]{5}/g, "$1");
  return seo.sort().join("") + body;
}

const missing = new Set();
const assets = new Set();
const links = new Set();
const differences = [];
const pages = routes.filter((path) => !path.startsWith("/_"));
const sizes = {};
for (const route of routes) {
  const file = route === "/" ? "index" : route.slice(1);
  const html = read(".next/server/app/" + file + ".html");
  if (baseline) {
    const original = content(read(join(baseline, file + ".html")));
    const current = content(html);
    if (original !== current) {
      let i = 0;
      while (original[i] === current[i]) i++;
      differences.push({
        route,
        offset: i,
        before: original.slice(i, i + 65),
        after: current.slice(i, i + 65),
      });
    }
  }
  const paths = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .matchAll(/\b(?:href|src|poster)="(\/(?!\/)[^"?#]*)/g);
  for (const [, value] of paths) {
    const path = decodeURIComponent(value);
    if (routes.includes(path)) links.add(path);
    else if (
      existsSync(
        path.startsWith("/_next/") ? ".next/" + path.slice(7) : "public" + path,
      )
    )
      assets.add(path);
    else missing.add(path);
  }
  const scripts = new Set(
    [...html.matchAll(/<script[^>]*src="\/_next\/([^"]+\.js)"/g)].map((m) =>
      decodeURIComponent(m[1]),
    ),
  );
  sizes[file] = [...scripts].reduce(
    (sum, script) => sum + statSync(".next/" + script).size,
    0,
  );
}
console.log({
  pages: pages.length,
  built: routes.length,
  linkedPages: links.size,
  assets: assets.size,
  missing: [...missing],
  differences: differences.length,
});
if (baseline && existsSync(join(baseline, "sizes.json"))) {
  const before = JSON.parse(read(join(baseline, "sizes.json")));
  console.table(
    Object.fromEntries(
      Object.entries(before).map(([file, bytes]) => [
        file,
        { before: bytes, after: sizes[file], delta: sizes[file] - bytes },
      ]),
    ),
  );
}
if (differences.length) console.error(differences.slice(0, 3));
assert.equal(missing.size, 0, "Unresolved internal links or files");
assert.equal(differences.length, 0, "Rendered content or metadata changed");
if (process.env.CHECK_LOCAL_PORT) {
  const port = Number(process.env.CHECK_LOCAL_PORT);
  assert.ok(Number.isInteger(port) && port > 0 && port <= 65535);
  const request = async (path) => {
    const response = await fetch("http://127.0.0.1:" + port + path, {
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    await response.arrayBuffer();
    assert.equal(response.status, 200, path);
  };
  const urls = [...pages, ...assets];
  for (let i = 0; i < urls.length; i += 6)
    await Promise.all(urls.slice(i, i + 6).map(request));
  console.log("Local HTTP 200:", urls.length);
}
