"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUpRight, RotateCcw, Search } from "lucide-react";
import { courses, levels, decision, bulletin } from "../courses";
import { matches } from "../records";
import { useSwap } from "../motion";

const levelNames = ["Đại học chính quy", "Sau đại học", "Liên kết quốc tế"];

export function Programs() {
  return (
    <Suspense fallback={<Catalog initial={0} />}>
      <SelectedLevel />
    </Suspense>
  );
}
function SelectedLevel() {
  const level = useSearchParams().get("he");
  return <Catalog key={level} initial={Math.max(0, levels.indexOf(level))} />;
}
function Catalog({ initial }) {
  const [tab, set, ref] = useSwap("programs", initial);
  const [term, query] = useState("");
  const [track, choose] = useState("");
  const [campus, locate] = useState("");
  const [score, compare] = useState("");
  const [limit, show] = useState(10);
  const list = courses.filter(
    (item) =>
      item.level === levels[tab] &&
      matches(
        term,
        item.name,
        item.code,
        item.track,
        item.description,
        item.location,
      ) &&
      (tab !== 0 ||
        ((!track || item.track === track) &&
          (!campus || item.location === campus) &&
          (score === "" || item.score <= Number(score)))),
  );
  const clear = () => {
    query("");
    choose("");
    locate("");
    compare("");
    show(10);
  };
  return (
    <section id="chuong-trinh" className="uth-index">
      <div className="index-top">
        <h2 className="font-headline">Tra cứu ngành học</h2>
        <div
          className="index-modes"
          role="group"
          aria-label="Bậc và hệ đào tạo"
        >
          {levelNames.map((label, i) => (
            <button
              key={label}
              className="chip"
              aria-pressed={i === tab}
              onClick={() => {
                if (i !== tab) {
                  clear();
                  set(i);
                  window.history.replaceState(
                    null,
                    "",
                    "/tuyen-sinh?he=" + levels[i] + "#chuong-trinh",
                  );
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="index-body">
        <div className="index-tools">
          <div className="index-fields" onChange={() => show(10)}>
            <label className="index-search">
              <Search size={18} aria-hidden="true" />
              <input
                className="field"
                aria-label="Tìm ngành học hoặc mã xét tuyển"
                type="search"
                placeholder="Tìm ngành hoặc mã…"
                value={term}
                onChange={(e) => query(e.target.value)}
              />
            </label>
            {!tab && (
              <>
                <label>
                  Chương trình
                  <select
                    className="field"
                    value={track}
                    onChange={(e) => choose(e.target.value)}
                  >
                    <option value="">Tất cả chương trình</option>
                    {["Chuẩn", "Tiên tiến", "Tiếng Anh"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Nơi học
                  <select
                    className="field"
                    value={campus}
                    onChange={(e) => locate(e.target.value)}
                  >
                    <option value="">Tất cả địa điểm</option>
                    <option>TP.HCM</option>
                    <option>Vũng Tàu</option>
                  </select>
                </label>
                <label>
                  Điểm chuẩn tối đa
                  <input
                    type="number"
                    className="field"
                    min="0"
                    inputMode="decimal"
                    value={score}
                    onChange={(e) => compare(e.target.value)}
                    placeholder="Ví dụ 900"
                  />
                </label>
              </>
            )}
          </div>
          <nav
            className="index-resources"
            aria-label="Thông tin dành cho thí sinh"
          >
            <Link href="/hoc-phi">
              Tính học phí <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/hoc-bong">
              Học bổng <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/phu-huynh">
              Góc phụ huynh <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </nav>
        </div>
        <div className="index-matches">
          <div className="index-tally">
            <span aria-live="polite">
              {list.length} {tab ? "chương trình" : "mã xét tuyển"}
            </span>
            <button
              onClick={clear}
              disabled={!term && !track && !campus && !score}
            >
              <RotateCcw size={14} aria-hidden="true" /> Xóa bộ lọc
            </button>
          </div>
          <p className="index-note">
            {tab === 0
              ? "Điểm chuẩn xét tuyển kết hợp đợt đầu năm 2026. Kiểm tra đúng mã, chương trình và nơi học."
              : "Một số chương trình tiêu biểu tại UTH."}
          </p>
          <div className="motion-box" ref={ref}>
            <div key={tab}>
              {!list.length && (
                <p className="index-empty">
                  Không có kết quả phù hợp. Hãy thử từ khóa khác hoặc bỏ bớt bộ
                  lọc.
                </p>
              )}
              {list
                .slice(0, limit)
                .map(({ name, slug, track, code, location, score }) => (
                  <Link
                    key={slug}
                    href={"/tuyen-sinh/" + slug}
                    prefetch={false}
                    className="index-row course-result"
                  >
                    <span className="index-code">{code || track}</span>
                    <div>
                      <h3>{name}</h3>
                      {code && (
                        <p>
                          {track} · {location}
                        </p>
                      )}
                    </div>
                    {code && <strong>{score} điểm</strong>}
                    <ArrowUpRight
                      className="index-arrow"
                      size={20}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
            </div>
          </div>
          {limit < list.length && (
            <button className="primary" onClick={() => show(limit + 10)}>
              Xem thêm {Math.min(list.length - limit, 10)} mã{" "}
              <ArrowDown size={17} aria-hidden="true" />
            </button>
          )}
          {!tab && (
            <div className="index-citations">
              <a href={decision}>Bảng điểm chuẩn UTH ↗</a>
              <a href={bulletin}>Thông tin tuyển sinh chính thức ↗</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
