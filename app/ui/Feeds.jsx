"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { Pager } from "./NewsPager";
import { useSwap } from "../motion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

const pageSize = 3;

function Photo({ item, featured }) {
  const image = useRef(null);
  useGSAP(
    () => {
      if (!image.current || !featured) return;
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 800px)",
        () => {
          const el = image.current;
          gsap.fromTo(
            el,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            },
          );
        },
      );
      return () => media.revert();
    },
    { dependencies: [item.photo, featured], revertOnUpdate: true },
  );
  return (
    <span className="news-window press-photo">
      {item.photo ? (
        <img
          ref={image}
          src={item.photo}
          alt={item.alt || ""}
          loading={featured ? "eager" : "lazy"}
          fetchPriority={featured ? "high" : undefined}
        />
      ) : (
        <span className="press-cover" aria-hidden="true">
          {item.category}
        </span>
      )}
    </span>
  );
}

function Story({ item, featured = false }) {
  const { slug, title, date, category } = item;
  const Heading = featured ? "h2" : "h3";
  return (
    <Link
      href={"/tin-tuc/" + slug}
      className={
        featured ? "lead-story press-main" : "news-card press-secondary"
      }
    >
      <Photo item={item} featured={featured} />
      <div className="news-copy">
        <div className="press-dateline">
          <span>{featured ? "Tin nổi bật · " + category : category}</span>
          {date && (
            <time dateTime={date.split("/").reverse().join("-")}>{date}</time>
          )}
        </div>
        <Heading>{title}</Heading>
        {featured && (
          <>
            {item.lead && <p>{item.lead}</p>}
            <span className="press-read">
              Đọc bài <ArrowRight size={17} aria-hidden="true" />
            </span>
          </>
        )}
      </div>
    </Link>
  );
}

export function Feeds({ entries, featured }) {
  const [page, set, ref] = useSwap("news");
  const count = Math.ceil(entries.length / pageSize);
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

  return (
    <section
      id="hub-news"
      className="press-spread"
      aria-labelledby="press-title"
    >
      <div className="press-mast">
        <h1 id="press-title">Tin tức &amp; Sự kiện</h1>
        <div className="press-jumps">
          <a className="press-jump" href="#kho-tin">
            <Search size={17} aria-hidden="true" /> Tìm trong kho tin
          </a>
          <Link className="press-jump" href="/thong-bao">
            Thông báo <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      {featured && <Story item={featured} featured />}
      {entries.length > 0 && (
        <div className="press-rail">
          <div className="press-rail-head">
            <h2>Tin mới</h2>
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
            <div key={page} className="press-cards">
              {entries
                .slice(page * pageSize, (page + 1) * pageSize)
                .map((item) => (
                  <Story key={item.slug} item={item} />
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
