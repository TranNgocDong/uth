"use client";

import { isoDate } from "@/utils/date";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Search,
  ListFilter,
  RotateCcw,
} from "lucide-react";
import { matches } from "@/utils/text";
import { useSwap } from "@/hooks/useTransitions";
import { Pager } from "./NewsPager";

const PAGE_SIZE = 6;

function Published({ date }) {
  if (!date) return <span className="press-stamp">Chưa ghi ngày</span>;
  return (
    <time className="press-stamp" dateTime={isoDate(date)}>
      {date}
    </time>
  );
}

export function NewsArchive({ entries, notices = false }) {
  const [query, search] = useState("");
  const [category, select] = useState("");
  const [month, setMonth] = useState("");
  const [page, setPage, results] = useSwap("feed");
  const categories = [...new Set(entries.map((entry) => entry.category))].sort(
    (a, b) => a.localeCompare(b, "vi"),
  );
  const months = [
    ...new Set(entries.map(({ date }) => date.slice(3)).filter(Boolean)),
  ];
  const list = entries.filter(
    (item) =>
      (!month || item.date.slice(3) === month) &&
      (!category || item.category === category) &&
      matches(query, item.title, item.category, item.date),
  );
  const title = notices ? "Thông báo" : "Kho tin UTH";
  const reset = () => {
    select("");
    setMonth("");
    search("");
    setPage(0);
  };

  return (
    <section
      id={notices ? "kho-thong-bao" : "kho-tin"}
      className="press-archive"
      aria-labelledby="press-index-title"
    >
      <div className="press-filters">
        <h2 id="press-index-title" className="font-headline">
          {notices ? "Tìm thông báo" : title}
        </h2>
        <div className="press-query">
          <label data-active={query ? "" : undefined}>
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              placeholder={
                notices
                  ? "Tiêu đề, chủ đề hoặc ngày đăng"
                  : "Tiêu đề, chủ đề, ngày đăng"
              }
              aria-label={notices ? "Tìm thông báo" : "Tìm trong kho tin UTH"}
              value={query}
              onChange={(e) => {
                search(e.target.value);
                setPage(0);
              }}
            />
          </label>
          <label data-active={category ? "" : undefined}>
            <ListFilter size={18} aria-hidden="true" />
            <select
              value={category}
              aria-label="Lọc theo chủ đề"
              onChange={(e) => {
                select(e.target.value);
                setPage(0);
              }}
            >
              <option value="">Tất cả chủ đề</option>
              {categories.map((label) => (
                <option key={label}>{label}</option>
              ))}
            </select>
          </label>
          <label data-active={month ? "" : undefined}>
            <CalendarDays size={18} aria-hidden="true" />
            <select
              value={month}
              aria-label="Lọc theo tháng đăng"
              onChange={(e) => {
                setMonth(e.target.value);
                setPage(0);
              }}
            >
              <option value="">Tất cả các tháng</option>
              {months.map((label) => (
                <option key={label} value={label}>
                  Tháng {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="press-status">
        <div>
          <span aria-live="polite">
            {list.length} {notices ? "thông báo" : "bài viết"}
          </span>
          <button
            type="button"
            onClick={reset}
            disabled={!category && !query && !month}
          >
            <RotateCcw size={14} aria-hidden="true" /> Xóa lọc
          </button>
        </div>
        {list.length > PAGE_SIZE && (
          <Pager
            label={title}
            page={page}
            set={setPage}
            count={Math.ceil(list.length / PAGE_SIZE)}
          />
        )}
      </div>
      <div className="motion-box" ref={results}>
        <div
          className="press-rows"
          key={notices ? page : [page, category, month].join(":")}
        >
          {list.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((item) => (
            <Link
              key={item.slug}
              className="press-row"
              prefetch={false}
              href={"/tin-tuc/" + item.slug}
            >
              <Published date={item.date} />
              {!notices && (
                <span className="press-thumb" aria-hidden="true">
                  {item.photo ? (
                    <img src={item.photo} alt="" loading="lazy" />
                  ) : (
                    "UTH"
                  )}
                </span>
              )}
              <div className="press-summary">
                <span className="press-tag">{item.category}</span>
                <h3>{item.title}</h3>
              </div>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
          {!list.length && (
            <p role="status">
              Không tìm thấy bài phù hợp. Hãy thử từ khóa khác hoặc xóa bộ lọc.
            </p>
          )}
        </div>
      </div>
      {!notices && (
        <Link className="press-jump" href="/thong-bao">
          Xem thông báo của trường <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}
