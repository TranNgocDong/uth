import topics from "@/features/topics/topics.json";
import Reading from "@/components/layout/Reading";
import TopicContent from "@/features/topics/TopicContent";
import { actions, photos, relatedTopics } from "@/features/topics/topicConfig";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: topics[slug]?.title + " | UTH" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const topic = topics[slug];
  if (!topic || !Object.hasOwn(topics, slug)) notFound();
  const [image, alt] = photos[slug] || [];
  return (
    <Reading
      slug={slug}
      action={actions[slug]}
      section={topic.title}
      title={topic.title}
      lead={topic.lead}
      photo={image && "/uth/" + image}
      alt={alt}
      sources={topic.sources}
      related={relatedTopics(slug)}
    >
      <TopicContent slug={slug} />
    </Reading>
  );
}
