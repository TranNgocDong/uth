import { news, notices, articlePath } from "./records";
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

const dateKey = (entry) => entry.date.split("/").reverse().join("");

export function archiveEntries(isNotice) {
  return posts
    .filter((post) => post.isNotice === isNotice)
    .map(({ title, date = "", slug, category }) => ({
      title,
      date,
      slug,
      category,
    }))
    .sort((a, b) => dateKey(b).localeCompare(dateKey(a)));
}
