"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Pager } from "./NewsPager";
import { news, articlePath } from "../records";
import { useSwap } from "../motion";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

const mediaByPath = new Map(
  news.map(([, url, src, , , alt, cover]) => [
    articlePath(url),
    { src, alt, cover },
  ]),
);

function Photo({ href, featured }) {
  const image = useRef(null);
  const { src, alt, cover } = mediaByPath.get(href) || {};
  useGSAP(
    () => {
      if (!image.current) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = image.current;
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          },
        );
      });
      return () => media.revert();
    },
    { dependencies: [src], revertOnUpdate: true },
  );
  return (
    <span className="news-window press-photo">
      {src ? (
        <img
          ref={image}
          src={src}
          alt={alt || ""}
          loading={featured ? "eager" : "lazy"}
        />
      ) : (
        <span className="press-cover" aria-hidden="true">
          {cover || "UTH"}
        </span>
      )}
    </span>
  );
}

function Story({ item, lead, featured = false }) {
  const { slug, title, date, category } = item;
  const href = "/tin-tuc/" + slug;
  const Heading = featured ? "h2" : "h3";
  return (
    <Link
      href={href}
      className={
        featured ? "lead-story press-main" : "news-card press-secondary"
      }
    >
      <Photo href={href} featured={featured} />
      <div className="news-copy">
        <div className="press-dateline">
          <span>{category}</span>
          {date && (
            <time dateTime={date.split("/").reverse().join("-")}>{date}</time>
          )}
        </div>
        <Heading>{title}</Heading>
        {lead && <p>{lead}</p>}
        <span className="press-read">
          Đọc bài <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function Feeds({ entries, lead }) {
  const [page, set, ref] = useSwap("news");
  const [featured, ...list] = entries;
  const count = Math.ceil(list.length / 2);
  const touch = useRef(null);
  function swipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) > Math.max(60, 1.6 * Math.abs(dy))) {
      const next = page - Math.sign(dx);
      if (next >= 0 && next < count) set(next);
    }
  }
  if (!featured) return null;
  return (
    <section id="hub-news" className="press-spread" aria-label="Tin nổi bật">
      <Story item={featured} lead={lead} featured />
      {list.length > 0 && (
        <div className="press-rail">
          <div className="press-rail-head">
            <h2>Tin khác</h2>
            {count > 1 && (
              <Pager
                label="Tin tức – Sự kiện"
                page={page}
                set={set}
                count={count}
              />
            )}
          </div>
          <div
            className="motion-box"
            ref={ref}
            aria-live="polite"
            onTouchStart={(e) => {
              touch.current = e.touches.length === 1 ? e.touches[0] : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={swipe}
          >
            <div key={page}>
              {list.slice(page * 2, page * 2 + 2).map((item) => (
                <Story key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
