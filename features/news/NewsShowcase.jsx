"use client";

import { isoDate } from "@/utils/date";
import { useLayoutEffect, useRef, useState } from "react";
import { useFrontMotion } from "./useFrontMotion";
import { gsap } from "gsap";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Search,
} from "lucide-react";
import { Pager } from "./NewsPager";
import Blueprint from "@/components/ui/Blueprint";

// The folded lines use one coordinate system across both panels. Only the
// train of light is animated, not the individual paths.
function RailLines() {
  const path = (i) =>
    `M-60 ${655 + i * 6} C380 ${810 + i * 2} ${485 + i * 13} ${610 + i * 7} 790 ${455 + i * 3} S1220 ${32 - i * 6} 1660 ${200 + i * 5}`;
  return (
    <svg
      className="front-lines"
      aria-hidden="true"
      viewBox="0 0 1600 800"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="1">
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={path(i)} />
        ))}
      </g>
      <path className="front-signal" pathLength="1" d={path(10)} />
    </svg>
  );
}

function Byline({ item, featured }) {
  return (
    <span className="front-meta">
      <span>{featured ? "Tin nổi bật · " + item.category : item.category}</span>
      {item.date && <time dateTime={isoDate(item.date)}>{item.date}</time>}
    </span>
  );
}

function Feature({ item }) {
  return (
    <div className="front-lead">
      <div className="front-copy">
        <Byline item={item} featured />
        <h2>
          <Link href={"/tin-tuc/" + item.slug}>{item.title}</Link>
        </h2>
        {item.lead && <p>{item.lead}</p>}
        <div className="front-actions">
          <Link href={"/tin-tuc/" + item.slug}>
            Đọc bài <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href="#tin-moi">
            Tin mới <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <Link
        href={"/tin-tuc/" + item.slug}
        className="front-image"
        tabIndex={-1}
        aria-label={item.title}
      >
        {item.photo ? (
          <img src={item.photo} alt={item.alt || ""} fetchPriority="high" />
        ) : (
          <Blueprint />
        )}
      </Link>
    </div>
  );
}

function Gallery({ entries, size }) {
  const [index, setIndex] = useState(0);
  const page = Math.floor(index / size);
  const [hasPaged, setHasPaged] = useState(false);
  // Remember a story, not a page number: the page size depends on the viewport.
  useLayoutEffect(() => {
    const saved = window.history.state?.uthStory;
    const previous = entries.findIndex((item) => item.slug === saved);
    if (previous >= 0) setIndex(previous);
  }, [entries]);

  function setPage(next) {
    const target = next * size;
    setHasPaged(true);
    setIndex(target);
    window.history.replaceState(
      { ...window.history.state, uthStory: entries[target].slug },
      "",
    );
  }
  const touch = useRef(null);
  const pages = Math.ceil(entries.length / size);
  const start = Math.max(0, Math.min(page * size, entries.length - size));

  function swipe(event) {
    const origin = touch.current;
    touch.current = null;
    if (!origin || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - origin.clientX;
    const dy = end.clientY - origin.clientY;
    if (Math.abs(dx) > Math.max(40, 1.4 * Math.abs(dy))) {
      setPage(gsap.utils.clamp(0, pages - 1, page - Math.sign(dx)));
    }
  }

  return (
    <>
      <div className="front-controls">
        <h2 id="gallery-title">Tin mới</h2>
        {pages > 1 && (
          <Pager
            label="Tin tức – Sự kiện"
            page={page}
            set={setPage}
            count={pages}
          />
        )}
      </div>
      <div
        className="front-shelf"
        data-moved={hasPaged}
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={swipe}
      >
        {entries.map((item, i) => {
          const position = i - start;
          const edge = position < 0 || position >= size;
          return (
            <Link
              key={item.slug}
              href={"/tin-tuc/" + item.slug}
              prefetch={false}
              className="front-print"
              style={{ "--position": position }}
              tabIndex={edge ? -1 : 0}
              aria-hidden={edge}
            >
              {item.photo ? (
                <img
                  src={item.photo}
                  alt={item.alt || ""}
                  loading={
                    position >= -size && position < 2 * size ? "eager" : "lazy"
                  }
                  fetchPriority={edge ? "low" : "auto"}
                  decoding="async"
                />
              ) : (
                <Blueprint />
              )}
              <span className="front-caption">
                <Byline item={item} />
                <span className="front-headline">{item.title}</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={20} />
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function NewsShowcase({ entries, featured }) {
  const root = useRef(null);
  const { size, pinned } = useFrontMotion(root);
  return (
    <section
      id="hub-news"
      className="news-stage"
      aria-labelledby="press-title"
      ref={root}
    >
      <span
        className="front-stop"
        id={pinned ? "tin-moi" : undefined}
        aria-hidden="true"
      />
      <div className="front-frame">
        <RailLines />
        <div className="front-mast">
          <h1 id="press-title">
            Tin tức <em>&amp;</em> Sự kiện
          </h1>
          <div className="front-jumps">
            <a href="#lich-su-kien">
              <CalendarDays size={17} aria-hidden="true" /> Lịch sự kiện
            </a>
            <a href="#kho-tin">
              <Search size={17} aria-hidden="true" /> Tìm trong kho tin
            </a>
            <Link href="/thong-bao">
              Thông báo <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="front-window">
          <div className="front-run">
            {featured && <Feature item={featured} />}
            <section
              className="front-gallery"
              id={pinned ? undefined : "tin-moi"}
              aria-labelledby="gallery-title"
            >
              <Gallery entries={entries} size={size} />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
