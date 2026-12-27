import { Archive } from "../ui/Archive";
import { archiveEntries, posts } from "../posts";
import Detail from "../ui/Detail";
import { Feeds } from "../ui/Feeds";
import "../ui/news-pages.css";

export const metadata = { title: "Tin tức và sự kiện | UTH" };

export default function Page() {
  const reports = new Map(posts.map((item) => [item.slug, item]));
  const entries = archiveEntries(false).map((entry) => {
    const { photo, alt } = reports.get(entry.slug);
    return { ...entry, photo, alt };
  });
  // The editorial pick is independent of the chronological archive.
  const feature =
    entries.find((item) => item.slug === "29628" && item.photo) ||
    entries.find((item) => item.photo) ||
    entries[0];
  return (
    <Detail index={3}>
      <Feeds
        featured={
          feature && { ...feature, lead: reports.get(feature.slug).lead }
        }
        entries={entries.filter((item) => item !== feature)}
      />
      <Archive entries={entries} />
    </Detail>
  );
}
