"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { courses, levels, decision, bulletin } from "../courses";
import { matches } from "../records";
import PortalHero from "./PortalHero";
import {
  CatalogSearch,
  CatalogTally,
  selectCatalogGroup,
} from "./CatalogTools";

const admissions = {
  daihoc: {
    name: "Đại học chính quy",
    photo: "/uth/7.webp",
    alt: "Mặt tiền giảng đường UTH",
    lead: "Tìm ngành học, đối chiếu điểm chuẩn và dự trù học phí cho hành trình tại UTH.",
  },
  saudaihoc: {
    name: "Sau đại học",
    photo: "/uth/4.webp",
    alt: "Sinh viên UTH thực hành tại phòng thí nghiệm",
    lead: "Khám phá chương trình thạc sĩ và tiến sĩ về công trình giao thông, vận tải và hàng hải.",
  },
  quocte: {
    name: "Liên kết quốc tế",
    photo: "/uth/uth-korea.webp",
    alt: "UTH làm việc với Tổng Lãnh sự quán Hàn Quốc tại TP.HCM",
    lead: "Tìm hiểu lộ trình học hai năm tại UTH và hai năm tại trường đối tác ở Hàn Quốc.",
  },
};
const batch = 8;
const empty = { term: "", track: "", campus: "", score: "" };
const tracks = [...new Set(courses.filter((c) => c.code).map((c) => c.track))];
const campuses = [...new Set(courses.map((c) => c.location).filter(Boolean))];

export function Programs() {
  return (
    <Suspense fallback={<Catalog level="daihoc" />}>
      <SelectedLevel />
    </Suspense>
  );
}

function SelectedLevel() {
  const requested = useSearchParams().get("he");
  return <Catalog level={levels.includes(requested) ? requested : "daihoc"} />;
}

function Catalog({ level }) {
  const { name, photo, alt, lead } = admissions[level];
  return (
    <>
      <PortalHero
        model="admission"
        photo={photo}
        alt={alt}
        eyebrow={name + " · Mã trường UTH"}
        title={
          <>
            Tuyển sinh <em>2026</em>
          </>
        }
        lead={lead}
      >
        <a className="primary" href="#chuong-trinh">
          Tra ngành học <ArrowDown size={18} aria-hidden="true" />
        </a>
        <Link className="index-shortcut" href="/hoi-tuyen-sinh">
          Hỏi tuyển sinh <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </PortalHero>
      <section
        id="chuong-trinh"
        className="uth-index"
        aria-labelledby="courses-title"
      >
        <div className="catalog-heading">
          <h2 id="courses-title" className="font-headline">
            Tra cứu ngành học
          </h2>
          <div
            className="catalog-modes"
            role="group"
            aria-label="Bậc và hệ đào tạo"
          >
            {levels.map((id) => (
              <button
                key={id}
                aria-pressed={level === id}
                onClick={() => {
                  if (level !== id)
                    selectCatalogGroup("he", id, "chuong-trinh");
                }}
              >
                {admissions[id].name}
              </button>
            ))}
          </div>
        </div>
        <CourseList key={level} level={level} />
        <nav
          className="catalog-resources"
          aria-label="Thông tin dành cho thí sinh"
        >
          <Link href="/hoc-phi">
            Ước tính học phí <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/hoc-bong">
            Học bổng <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/phu-huynh">
            Góc phụ huynh <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {level === "daihoc" && (
            <>
              <a href={decision}>
                Bảng điểm chuẩn gốc{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={bulletin}>
                Thông tin tuyển sinh chính thức{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </>
          )}
        </nav>
      </section>
    </>
  );
}

function CourseList({ level }) {
  const [filters, setFilters] = useState(empty);
  const [limit, show] = useState(batch);
  const { term, track, campus, score } = filters;
  const bachelor = level === "daihoc";
  const list = courses.filter(
    (item) =>
      item.level === level &&
      matches(
        term,
        item.name,
        item.code,
        item.track,
        item.description,
        item.location,
      ) &&
      (!track || item.track === track) &&
      (!campus || item.location === campus) &&
      (score === "" || item.score <= Number(score)),
  );
  function update(patch) {
    show(batch);
    setFilters((current) => ({ ...current, ...patch }));
  }
  return (
    <>
      <div className="catalog-controls">
        <CatalogSearch
          label={
            bachelor
              ? "Tên ngành hoặc mã xét tuyển"
              : "Tên chương trình hoặc từ khóa"
          }
          term={term}
          update={(term) => update({ term })}
        />
        {bachelor && (
          <>
            <select
              aria-label="Chương trình"
              value={track}
              onChange={(e) => update({ track: e.target.value })}
            >
              <option value="">Chương trình</option>
              {tracks.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <select
              aria-label="Nơi học"
              value={campus}
              onChange={(e) => update({ campus: e.target.value })}
            >
              <option value="">Nơi học</option>
              {campuses.map((place) => (
                <option key={place}>{place}</option>
              ))}
            </select>
            <input
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              aria-label="Điểm chuẩn tối đa"
              placeholder="Điểm chuẩn tối đa"
              value={score}
              onChange={(e) => update({ score: e.target.value })}
            />
          </>
        )}
      </div>
      <CatalogTally
        filtered={term || track || campus || score}
        clear={() => update(empty)}
      >
        {list.length} {bachelor ? "mã xét tuyển" : "chương trình tiêu biểu"}
        {bachelor && (
          <span className="catalog-note">
            Xét tuyển kết hợp đợt đầu năm 2026
          </span>
        )}
      </CatalogTally>
      <div className="catalog-results">
        {!list.length && (
          <p className="catalog-empty">
            Không có kết quả phù hợp. Hãy thử từ khóa khác hoặc bỏ bớt bộ lọc.
          </p>
        )}
        {list
          .slice(0, limit)
          .map(({ name, slug, track, code, location, score, description }) => (
            <Link
              key={slug}
              href={"/tuyen-sinh/" + slug}
              prefetch={false}
              className="catalog-course"
            >
              <span className="catalog-code">{code || track}</span>
              <div>
                <h3>{name}</h3>
                <p>{code ? track + " · " + location : description}</p>
              </div>
              {code && (
                <strong>
                  {score} <small>điểm</small>
                </strong>
              )}
              <ArrowUpRight
                className="catalog-arrow"
                size={19}
                aria-hidden="true"
              />
            </Link>
          ))}
      </div>
      {limit < list.length && (
        <button className="catalog-more" onClick={() => show(limit + batch)}>
          Xem thêm {Math.min(list.length - limit, batch)} mã
          <ArrowDown size={17} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
