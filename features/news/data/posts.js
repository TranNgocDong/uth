import { isoDate } from "@/utils/date";
import { news, notices, articlePath } from "@/features/news/data/headlines";
import reports from "./articles.json";
export const posts = [...news, ...notices].map(
  ([title, url, photo, , , alt]) => ({
    ...reports[url],
    title,
    url,
    photo,
    alt,
    slug: articlePath(url).split("/").pop(),
    isNotice: notices.some(([, href]) => url === href),
  }),
);

export function archiveEntries(isNotice) {
  return posts
    .filter((post) => post.isNotice === isNotice)
    .map(({ title, date = "", slug, category }) => ({
      title,
      date,
      slug,
      category,
    }))
    .sort((a, b) => isoDate(b.date).localeCompare(isoDate(a.date)));
}

export function getNewsPage() {
  const bySlug = new Map(posts.map((item) => [item.slug, item]));
  const entries = archiveEntries(false).map((entry) => {
    const { photo, alt } = bySlug.get(entry.slug);
    return { ...entry, photo, alt };
  });
  // The editorial pick is independent of the chronological archive.
  const feature =
    entries.find((item) => item.slug === "29628" && item.photo) ||
    entries.find((item) => item.photo) ||
    entries[0];
  const videos = entries
    .filter(({ category }) => category === "UTH-TV")
    .map((item) => ({ ...item, source: bySlug.get(item.slug).source }));
  return {
    entries,
    videos,
    featured: feature && { ...feature, lead: bySlug.get(feature.slug).lead },
    latest: entries.filter((item) => item !== feature),
    notices: archiveEntries(true).slice(0, 3),
  };
}
