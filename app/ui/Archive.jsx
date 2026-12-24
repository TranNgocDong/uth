"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, ListFilter, X } from "lucide-react";
import { matches } from "../records";
import { useSwap } from "../motion";
import { Pager } from "./NewsPager";

const pageSize = 6;

function Published({ date }) {
  if (!date)
    return (
      <span className="press-stamp" aria-label="Không ghi ngày">
        —
      </span>
    );
  const [day, month, year] = date.split("/");
  return (
    <time
      className="press-stamp"
      dateTime={[year, month, day].join("-")}
      aria-label={date}
    >
      <span>{day}</span>
      <span>
        Tháng {month}
        <br />
        {year}
      </span>
    </time>
  );
}

export function Archive({ entries, notices = false }) {
  const [query, search] = useState("");
  const [category, select] = useState("");
  const [page, setPage, results] = useSwap("feed");
  const categories = [...new Set(entries.map((entry) => entry.category))].sort(
    (a, b) => a.localeCompare(b, "vi"),
  );
  const list = entries.filter(
    (item) =>
      (!category || item.category === category) &&
      matches(query, item.title, item.category, item.date),
  );
  const title = notices ? "Thông báo" : "Kho tin UTH";
  const reset = () => {
    select("");
    search("");
    setPage(0);
  };

  return (
    <section
      id={notices ? "kho-thong-bao" : "kho-tin"}
      className="catalog press-archive"
      aria-labelledby="press-index-title"
    >
      <div className="press-filters">
        <h2 id="press-index-title" className="font-headline text-headline-lg">
          {notices ? "Bảng thông báo" : title}
        </h2>
        <div className="press-query">
          <label>
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              placeholder="Tìm tiêu đề, chủ đề, ngày đăng…"
              aria-label={notices ? "Tìm thông báo" : "Tìm trong kho tin UTH"}
              value={query}
              onChange={(e) => {
                search(e.target.value);
                setPage(0);
              }}
            />
          </label>
          <label>
            <ListFilter size={19} aria-hidden="true" />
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
        </div>
      </div>
      <div className="press-status">
        <div>
          <span aria-live="polite">{list.length} kết quả</span>
          {(category || query) && (
            <button type="button" onClick={reset}>
              <X size={14} aria-hidden="true" /> Xóa bộ lọc
            </button>
          )}
        </div>
        {list.length > pageSize && (
          <Pager
            label={title}
            page={page}
            set={setPage}
            count={Math.ceil(list.length / pageSize)}
          />
        )}
      </div>
      <div className="motion-box" ref={results}>
        <div className="press-rows" key={page}>
          {list.slice(page * pageSize, (page + 1) * pageSize).map((item) => (
            <Link
              key={item.slug}
              className="archive-row press-row"
              prefetch={false}
              href={"/tin-tuc/" + item.slug}
            >
              <Published date={item.date} />
              <span className="press-tag">{item.category}</span>
              <h3>{item.title}</h3>
              <ArrowUpRight size={21} aria-hidden="true" />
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
