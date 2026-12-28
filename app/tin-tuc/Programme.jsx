"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { campusDay, events } from "./events";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

function Agenda({ initialDay }) {
  const [day, setDay] = useState(initialDay);
  useEffect(() => {
    // The generated page can outlive the events it lists.
    const sync = () => setDay(campusDay());
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const current = events.filter((event) => (event.end || event.date) >= day);
  const visible = current.length
    ? current.slice(0, 3)
    : events.slice(-3).reverse();
  return (
    <section
      className="press-agenda"
      id="lich-su-kien"
      aria-labelledby="agenda-heading"
    >
      <h2 id="agenda-heading">Lịch sự kiện</h2>
      {visible.map(({ date, end, slug, label, description }) => {
        const [year, month, day] = date.split("-");
        return (
          <Link
            key={date}
            className="agenda-event"
            href={"/tin-tuc/" + slug}
            prefetch={false}
          >
            <span className="agenda-date">
              <span>
                <time dateTime={date}>{day}</time>
                {end && (
                  <>
                    –<time dateTime={end}>{end.slice(-2)}</time>
                  </>
                )}
              </span>
              Tháng {month}/{year}
            </span>
            <div>
              <h3>{description}</h3>
              <p>{label}</p>
            </div>
            <ArrowRight aria-hidden="true" />
          </Link>
        );
      })}
    </section>
  );
}

export function Programme({ initialDay, notices, videos }) {
  const programme = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const root = programme.current;
        for (const block of root.querySelectorAll(
          ".press-agenda, .press-bulletins",
        )) {
          gsap.from(block, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: block, start: "top 96%", once: true },
          });
        }
        const tv = root.querySelector(".press-tv");
        if (tv) {
          gsap.from(tv.querySelectorAll(".tv-poster"), {
            clipPath: "inset(0 100% 0 0)",
            duration: 0.82,
            stagger: 0.12,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: tv, start: "top 90%", once: true },
          });
        }
      });
      return () => media.revert();
    },
    { scope: programme },
  );
  return (
    <div className="press-programme" ref={programme}>
      <div className="programme-columns">
        <Agenda initialDay={initialDay} />
        <section className="press-bulletins" aria-labelledby="bulletin-heading">
          <div className="press-rail-head">
            <h2 id="bulletin-heading">Thông báo</h2>
            <Link href="/thong-bao" className="press-jump">
              Xem tất cả <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {notices.map(({ slug, title, date }) => (
            <Link
              key={slug}
              className="bulletin-link"
              href={"/tin-tuc/" + slug}
              prefetch={false}
            >
              <time dateTime={date.split("/").reverse().join("-")}>{date}</time>
              <h3>{title}</h3>
            </Link>
          ))}
        </section>
      </div>
      {videos.length > 0 && (
        <section className="press-tv" aria-labelledby="tv-heading">
          <h2 id="tv-heading">UTH-TV</h2>
          <div className="tv-editions">
            {videos.map(({ slug, title, date, photo, alt, source }) => (
              <article key={slug}>
                <a
                  className="tv-poster"
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Xem trên YouTube · " + title}
                >
                  <img
                    src={photo}
                    alt={alt || ""}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <Play size={21} fill="currentColor" aria-hidden="true" />
                  </span>
                </a>
                <Link href={"/tin-tuc/" + slug} prefetch={false}>
                  <time dateTime={date.split("/").reverse().join("-")}>
                    {date}
                  </time>
                  <h3>
                    {title} <ArrowUpRight size={18} aria-hidden="true" />
                  </h3>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
