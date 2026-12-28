"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { levels, decision, bulletin } from "./data/courses";
import {
  PROGRAM_LEVELS,
  EMPTY_FILTERS,
  courseTracks,
  studyLocations,
  filterCourses,
} from "./data/courseCatalog";
import PortalHero from "@/components/layout/PortalHero";
import {
  CatalogSearch,
  CatalogTally,
  selectCatalogGroup,
} from "@/components/ui/CatalogTools";

const PAGE_SIZE = 8;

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
  const { name, photo, alt, lead } = PROGRAM_LEVELS[level];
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
                {PROGRAM_LEVELS[id].name}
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
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [limit, show] = useState(PAGE_SIZE);
  const { term, track, campus, score } = filters;
  const bachelor = level === "daihoc";
  const list = filterCourses(level, filters);
  function update(patch) {
    show(PAGE_SIZE);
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
              {courseTracks.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <select
              aria-label="Nơi học"
              value={campus}
              onChange={(e) => update({ campus: e.target.value })}
            >
              <option value="">Nơi học</option>
              {studyLocations.map((place) => (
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
        clear={() => update(EMPTY_FILTERS)}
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
        <button
          className="catalog-more"
          onClick={() => show(limit + PAGE_SIZE)}
        >
          Xem thêm {Math.min(list.length - limit, PAGE_SIZE)} mã
          <ArrowDown size={17} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
