import { NewsArchive } from "@/features/news/NewsArchive";
import { getNewsPage } from "@/features/news/data/posts";
import Detail from "@/components/layout/Detail";
import { NewsShowcase } from "@/features/news/NewsShowcase";
import { Programme } from "@/features/news/Programme";
import { campusDay } from "@/features/news/data/events";
import "@/features/news/news-pages.css";
import "@/features/news/programme.css";
import "@/features/news/front.css";

export const metadata = { title: "Tin tức và sự kiện | UTH" };

export default function Page() {
  const { entries, videos, featured, latest, notices } = getNewsPage();
  return (
    <Detail index={3}>
      <NewsShowcase featured={featured} entries={latest} />
      <Programme videos={videos} notices={notices} initialDay={campusDay()} />
      <NewsArchive entries={entries} />
    </Detail>
  );
}
