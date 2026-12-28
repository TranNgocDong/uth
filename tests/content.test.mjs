import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Resolve the same local aliases and JSON imports as Next, without transpiling JSX.
const root = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (
      !context.parentURL?.startsWith(root.href) ||
      context.parentURL.includes("/node_modules/") ||
      !(specifier.startsWith("@/") || specifier.startsWith("."))
    ) {
      return next(specifier, context);
    }
    const file = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), root)
      : new URL(specifier, context.parentURL);
    if (!/\.\w+$/.test(file.pathname)) file.pathname += ".js";
    const json = file.pathname.endsWith(".json");
    return {
      url: file.href,
      format: json ? "json" : "module",
      ...(json && { importAttributes: { type: "json" } }),
      shortCircuit: true,
    };
  },
});

const { normalize, matches } = await import("@/utils/text");
const { isoDate } = await import("@/utils/date");
const { searchIndex } = await import("@/features/search/searchIndex");
const { buildRecords, findResults } = await import("@/features/search/ranking");
const { filterCourses, EMPTY_FILTERS } =
  await import("@/features/admissions/data/courseCatalog");
const { courses, levels } = await import("@/features/admissions/data/courses");
const { units, unitPath } = await import("@/features/departments/data/units");
const { posts, getNewsPage, archiveEntries } =
  await import("@/features/news/data/posts");
const { articlePath } = await import("@/features/news/data/headlines");
const { exam } = await import("@/features/news/data/exam");
const { events } = await import("@/features/news/data/events");
const { serviceCards } = await import("@/features/services/data/serviceCards");
const { campuses, stops } = await import("@/features/campuses/campuses");

test("accent-insensitive, token-based lookup", () => {
  assert.equal(normalize("ĐÀO tạo · TP.HCM"), "dao tao tp hcm");
  assert.ok(matches("  hoc   DAI ", "Đại", "học"));
  assert.ok(!matches("học bổng", "Đại học"));
});

test("search ranks exact matches, filters groups and retains distinct destinations", () => {
  const records = buildRecords(searchIndex);
  const { results } = findResults(records, "hoc phi va tin chi");
  assert.equal(results[0].url, "/hoc-phi");
  const all = findResults(records, "").results;
  assert.equal(new Set(all.map((r) => r.url)).size, all.length);
  assert.ok(
    findResults(records, "", 2).results.every((r) =>
      r.url.startsWith("/don-vi"),
    ),
  );
  const paths = new Set(all.map((r) => r.url));
  for (const { id } of units) assert.ok(paths.has(unitPath(id)), id);
  for (const { slug } of courses)
    assert.ok(paths.has("/tuyen-sinh/" + slug), slug);
});

test("news and notices have unique canonical slugs and ordered dates", () => {
  assert.equal(isoDate("02/01/2026"), "2026-01-02");
  assert.equal(isoDate(), "");
  assert.equal(
    articlePath("https://ut.edu.vn/tin-29698.html"),
    "/tin-tuc/29698",
  );
  assert.equal(articlePath("/261119_0001.pdf"), "/tin-tuc/261119_0001");
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length);
  for (const group of [false, true]) {
    const dates = archiveEntries(group).map((p) => isoDate(p.date));
    assert.deepEqual(dates, dates.toSorted().reverse());
  }
  const { featured, latest, entries, notices } = getNewsPage();
  assert.ok(!latest.some((p) => p.slug === featured.slug));
  assert.equal(entries.length, latest.length + 1);
  assert.deepEqual(notices, archiveEntries(true).slice(0, 3));
});

test("each calendar entry opens an article and dates are chronological", () => {
  const dates = events.map((e) => e.date);
  assert.deepEqual(dates, dates.toSorted());
  for (const { slug } of events)
    assert.ok(
      [...posts, exam].some((p) => p.slug === slug),
      slug,
    );
});

test("programme filtering by level, code, campus, track and score", () => {
  assert.equal(new Set(courses.map((c) => c.slug)).size, courses.length);
  assert.equal(
    levels.flatMap((level) => filterCourses(level, EMPTY_FILTERS)).length,
    courses.length,
  );
  const item = courses.find((c) => c.code && c.score);
  const filters = {
    term: item.code.toLowerCase(),
    score: String(item.score),
    track: item.track,
    campus: item.location,
  };
  assert.ok(filterCourses(item.level, filters).includes(item));
  assert.ok(
    !filterCourses(item.level, {
      ...filters,
      score: String(item.score - 1),
    }).includes(item),
  );
});

test("service destinations and the six stops on the campus tour", () => {
  assert.ok(serviceCards.length > 0);
  for (const { href, title } of serviceCards) assert.ok(href, title);
  assert.equal(campuses.length, 6);
  assert.deepEqual(new Set(stops), new Set(campuses));
  for (const { address, point, href } of campuses) {
    assert.ok(address && point.length === 2 && point.every(Number.isFinite));
    assert.equal(new URL(href).hostname, "www.google.com");
  }
});

test("contact links and destinations used by the navigation", async () => {
  const { CONTACTS } = await import("@/config/contacts");
  const { menuItems } = await import("@/config/navigation");
  assert.equal(CONTACTS.admissions.href, "tel:02835128986");
  assert.equal(CONTACTS.admissions.internationalHref, "tel:+842835128986");
  for (const { label, href, items } of menuItems) {
    assert.ok(label && items.length);
    if (items.length === 1) assert.equal(href, items[0][1]);
    for (const [name, url] of items) assert.ok(name && url, label);
  }
});
