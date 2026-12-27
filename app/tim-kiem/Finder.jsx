"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { normalize, matches, searchIndex } from "../records";
import PortalHero from "../ui/PortalHero";
import { CatalogSearch, CatalogTally } from "../ui/CatalogTools";

const types = [
  "Tất cả",
  "Đào tạo",
  "Đơn vị",
  "Tin và thông báo",
  "Dịch vụ",
  "Khác",
];
function category(url) {
  if (/^\/(tuyen-sinh|dao-tao|hoi-tuyen-sinh|hoc-phi|hoc-bong)/.test(url))
    return 1;
  if (url.startsWith("/don-vi")) return 2;
  if (/^\/(tin-tuc|thong-bao)/.test(url)) return 3;
  if (
    /^\/(dich-vu|huong-dan|tra-cuu-van-bang|sinh-vien)/.test(url) ||
    /portal\.ut|support\.ut/.test(url)
  )
    return 4;
  return 5;
}
const records = [
  ["Tuyển sinh 2026", "/tuyen-sinh", "mã ngành điểm chuẩn"],
  ["Học phí và tín chỉ", "/hoc-phi", "ước tính"],
  ["Hướng dẫn sử dụng dịch vụ", "/huong-dan", "thủ tục sinh viên"],
  ["Hỏi về tuyển sinh", "/hoi-tuyen-sinh", "tư vấn soạn thư"],
  ["Danh bạ đơn vị", "/don-vi", "liên hệ điện thoại email"],
  ...searchIndex,
].map(([name, url, hints]) => ({
  name,
  url,
  hints,
  group: category(url),
  key: normalize(name),
}));

export default function Finder() {
  const [query, setQuery] = useState("");
  const [group, choose] = useState(0);
  const [limit, show] = useState(10);
  const term = normalize(query);
  const ranked = records.filter(
    (r) =>
      (!group || r.group === group) &&
      (!term || matches(query, r.name, r.hints)),
  );
  if (term) {
    const rank = (r) =>
      r.key === term
        ? 0
        : r.key.startsWith(term)
          ? 1
          : r.key.includes(term)
            ? 2
            : 3;
    ranked.sort((a, b) => rank(a) - rank(b));
  }
  const seen = new Set();
  const results = ranked.filter(({ url }) => !seen.has(url) && seen.add(url));
  const update = (q) => {
    show(10);
    setQuery(q);
  };
  return (
    <div className="v2-lookup uth-index">
      <PortalHero
        title="Tìm kiếm toàn trường"
        eyebrow="Cổng thông tin UTH"
        model="admission"
      >
        <form
          className="w-full"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("ket-qua").focus();
          }}
        >
          <CatalogSearch
            label="Tìm ngành học, dịch vụ, đơn vị, tin tức…"
            term={query}
            update={update}
          />
        </form>
        <a href="#ket-qua" aria-live="polite">
          Xem {results.length} kết quả <ArrowDown size={17} />
        </a>
      </PortalHero>
      <section id="ket-qua" className="mt-[var(--section-gap)]" tabIndex={-1}>
        <div className="catalog-heading">
          <h2 className="font-headline">Kết quả tìm kiếm</h2>
          <div role="group" aria-label="Loại kết quả" className="catalog-modes">
            {types.map((label, i) => (
              <button
                key={label}
                aria-pressed={group === i}
                onClick={() => {
                  show(10);
                  choose(i);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <CatalogTally
          filtered={query || group}
          clear={() => {
            update("");
            choose(0);
          }}
        >
          {results.length} kết quả {term && "cho “" + query + "”"}
        </CatalogTally>
        <div className="v2-hits">
          {results.slice(0, limit).map(({ name, group, url }) => (
            <Link key={url} href={url} prefetch={false}>
              <span>{types[group]}</span>
              {name}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          {!results.length && (
            <p className="v2-no-match">
              Không tìm thấy kết quả. Hãy thử từ khóa ngắn hơn hoặc đổi nhóm tìm
              kiếm.
            </p>
          )}
        </div>
        {results.length > limit && (
          <button className="catalog-more" onClick={() => show(limit + 10)}>
            Xem thêm <ArrowDown size={17} />
          </button>
        )}
      </section>
    </div>
  );
}
