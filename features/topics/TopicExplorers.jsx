"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Model from "@/components/ui/Model";

// Each photo caption dates the image independently of the event (see PHOTOS.md).
const prints = {
  1988: ["/uth/1.webp", "Tư liệu lễ khai giảng của trường"],
  1991: ["/news/29530.webp", "Đoàn UTH tại xưởng đóng tàu năm 2026"],
  2001: ["/uth/2.webp", "Mặt tiền giảng đường UTH ngày nay"],
  2013: ["/uth/7.webp", "Khuôn viên UTH ngày nay"],
  2026: ["/news/29682.webp", "Đại diện UTH tại lễ bế mạc AMFUF 2026"],
};

export function Milestones({ sections }) {
  const [current, choose] = useState(0);
  return (
    <section
      id="moc-lich-su"
      className="milestones"
      aria-label="Các mốc lịch sử"
    >
      <div className="milestone-years" role="group" aria-label="Chọn năm">
        {sections.map(({ heading }, i) => (
          <button
            key={heading}
            aria-pressed={current === i}
            onClick={() => choose(i)}
          >
            {heading.split(" · ")[0]}
          </button>
        ))}
      </div>
      <div className="milestone-slides" aria-live="polite">
        {sections.map(({ heading, text }, i) => {
          const [year, title] = heading.split(" · ");
          const [image, caption] = prints[year];
          return (
            <div className="milestone" key={year} aria-hidden={current !== i}>
              <figure>
                <img
                  src={image}
                  alt={caption}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <figcaption>{caption}</figcaption>
              </figure>
              <div>
                <time dateTime={year}>{year}</time>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CourseGroups({ groups }) {
  const [current, choose] = useState(0);
  const group = groups[current];
  return (
    <section className="course-groups" aria-labelledby="group-heading">
      <h2 id="group-heading">Gợi ý ngành học theo lĩnh vực</h2>
      <div role="group" className="topic-choices" aria-label="Lĩnh vực">
        {groups.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === current}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="course-exhibit">
        <Model id={group.model} />
        <div aria-live="polite" aria-atomic="true">
          <ul key={group.model}>
            {group.items.map(({ code, name, slug }) => (
              <li key={slug}>
                <Link href={"/tuyen-sinh/" + slug} prefetch={false}>
                  <span>
                    <small>{code}</small>
                    {name}
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Link className="topic-action" href="/tuyen-sinh#chuong-trinh">
        Xem tất cả chương trình <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}

export function Reports({ sections, archiveUrl, employmentUrl }) {
  const [year, choose] = useState(null);
  // Coverage is from the four sections in topics.json. Degrees have no year filter.
  const reports = [
    { years: "2024–2025", since: 2024, link: "Mở danh mục UTH, mục 1.1" },
    { years: "2023–2025", since: 2023, link: "Mở danh mục UTH, mục 1.2" },
    { years: "2022–2025", since: 2022, link: "Mở danh mục UTH, mục 2" },
    { link: "Tra cứu văn bằng", href: "/tra-cuu-van-bang" },
  ];
  return (
    <section className="year-reports" aria-labelledby="report-heading">
      <h2 id="report-heading">Tra cứu theo năm báo cáo</h2>
      <div role="group" aria-label="Năm báo cáo" className="topic-choices">
        {[null, 2025, 2024, 2023, 2022].map((n) => (
          <button
            key={n ?? "all"}
            aria-pressed={year === n}
            onClick={() => choose(n)}
          >
            {n ?? "Tất cả"}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {sections.map(({ heading, text }, i) => {
          const report = reports[i];
          if (year && (!report.since || report.since > year)) return null;
          const employment = i === 2 && year === 2025;
          return (
            <div className="report-section" key={heading}>
              {report.years && <small>{report.years}</small>}
              <h3>{heading}</h3>
              <p>{text}</p>
              {report.href ? (
                <Link className="topic-action" href={report.href}>
                  {report.link} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <a
                  className="topic-action"
                  href={employment ? employmentUrl : archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {employment ? "Báo cáo việc làm năm 2025" : report.link}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
