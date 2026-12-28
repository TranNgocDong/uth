import { isoDate } from "@/utils/date";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { articlePath } from "@/features/news/data/headlines";
import Detail from "@/components/layout/Detail";
import Blueprint from "@/components/ui/Blueprint";
import styles from "./article.module.css";

// The local WebP covers are all 960px wide. Reserve each frame before decode.
const coverHeight = {
  "/uth0.webp": 720,
  "/uth1.webp": 616,
  "/uth3.webp": 641,
  "/news/29699.webp": 540,
  "/news/29693.webp": 540,
  "/news/29692.webp": 695,
  "/news/29688.webp": 505,
  "/news/29686.webp": 540,
  "/news/29682.webp": 503,
  "/news/29628.webp": 638,
  "/news/29532.webp": 540,
};

function Byline({ post: { category, date } }) {
  return (
    <div className={styles.byline}>
      <span>{category}</span>
      {date && (
        <time dateTime={isoDate(date)}>
          <span className="sr-only">Ngày đăng </span>
          {date}
        </time>
      )}
    </div>
  );
}

function Cover({ post, schedule }) {
  const { photo, alt, source } = post;
  if (!photo) {
    return (
      <div className={styles.poster}>
        <Blueprint />
        {schedule.length > 0 && (
          <div className={styles.schedule}>
            {schedule.map(({ label, posterLabel, date, end }) => (
              <div key={date}>
                <span>{posterLabel || label}</span>
                <p>
                  <time dateTime={date}>
                    {end ? date.slice(-2) : date.split("-").reverse().join(".")}
                  </time>
                  {end && (
                    <>
                      –
                      <time dateTime={end}>
                        {end.split("-").reverse().join(".")}
                      </time>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const movie = source?.startsWith("https://www.youtube.com/watch");
  const image = (
    <img
      src={photo}
      alt={alt || ""}
      fetchPriority="high"
      width={960}
      height={coverHeight[photo] ?? 640}
    />
  );
  return (
    <figure className={`portal-figure ${styles.figure}`}>
      {movie ? (
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Xem bản tin trên YouTube"
        >
          {image}
          <span>
            <Play size={20} fill="currentColor" aria-hidden="true" />
          </span>
        </a>
      ) : (
        image
      )}
      {alt && <figcaption aria-hidden={!movie}>{alt}</figcaption>}
    </figure>
  );
}

export default function NewsArticle({ post, schedule, sources, related }) {
  const { category, title, lead, paragraphs, isNotice } = post;
  return (
    <Detail index={isNotice ? 6 : 3} section={category}>
      <section className={styles.report} aria-labelledby="news-title">
        <article>
          <header className={styles.opening}>
            <div>
              <Byline post={post} />
              <h1 id="news-title">{title}</h1>
              {lead && <p>{lead}</p>}
              <div className={styles.shortcuts}>
                <a className="primary" href="#noi-dung">
                  Đọc toàn văn <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a href="#tai-lieu">
                  Nguồn và tài liệu <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <Cover post={post} schedule={schedule} />
          </header>
          <div className={styles.body} id="noi-dung">
            <div>
              {paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <section id="tai-lieu" className="portal-sources">
              <h2>Nguồn và tài liệu</h2>
              {sources.map(([label, url], i) =>
                url && (!i || url !== sources[0][1]) ? (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : null,
              )}
            </section>
          </div>
        </article>
      </section>
      <section className={styles.related} aria-labelledby="news-related">
        <div className={styles.heading}>
          <h2 id="news-related" className="font-headline">
            Bài liên quan
          </h2>
          <Link href={isNotice ? "/thong-bao" : "/tin-tuc"}>
            {isNotice ? "Tất cả thông báo" : "Tin tức và sự kiện"}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.stories}>
          {related.map((item) => (
            <Link
              href={articlePath(item.url)}
              key={item.url}
              className="news-card"
            >
              {item.photo && (
                <span className="news-window">
                  <img src={item.photo} alt="" loading="lazy" />
                </span>
              )}
              <div className="news-copy">
                <Byline post={item} />
                <h3>{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Detail>
  );
}
