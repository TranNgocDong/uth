import Reading from "@/components/layout/Reading";
import { posts } from "@/features/news/data/posts";
import { articlePath } from "@/features/news/data/headlines";
import { notFound } from "next/navigation";
import { events } from "@/features/news/data/events";
import NewsArticle from "@/features/news/NewsArticle";
import { exam } from "@/features/news/data/exam";
export const dynamicParams = false;
const articles = [...posts, exam];
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
const getPost = (slug) => articles.find((p) => p.slug === slug);
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: getPost(slug)?.title + " | UTH" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const {
    title,
    category,
    date,
    photo,
    alt,
    lead,
    paragraphs,
    url,
    source,
    isNotice,
  } = post;
  const group = posts
    .filter((p) => p !== post && p.isNotice === isNotice)
    .sort(
      (a, b) =>
        Number(b.category === category) - Number(a.category === category),
    )
    .slice(0, 3);
  const sources = [
    [
      url.endsWith(".pdf")
        ? "Văn bản gốc của UTH (PDF)"
        : "Bản gốc trên website UTH",
      url,
    ],
    [
      post.sourceLabel ||
        (category === "UTH-TV"
          ? "Xem trên YouTube"
          : "Tài liệu bổ sung của UTH"),
      source,
    ],
  ];
  const schedule = events.filter((item) => item.slug === slug);
  if (!isNotice || schedule.length > 0) {
    return (
      <NewsArticle
        post={post}
        schedule={schedule}
        sources={sources}
        related={group}
      />
    );
  }
  return (
    <Reading
      index={6}
      section={category}
      title={title}
      eyebrow={[category, date].filter(Boolean).join(" · ")}
      lead={lead}
      photo={photo}
      alt={alt}
      sources={sources}
      related={[
        ...group.map((p) => [p.title, articlePath(p.url)]),
        ["Tất cả thông báo", "/thong-bao"],
      ]}
    >
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </Reading>
  );
}
