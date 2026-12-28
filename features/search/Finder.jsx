"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { types, buildRecords, findResults } from "./ranking";
import PortalHero from "@/components/layout/PortalHero";
import { CatalogSearch, CatalogTally } from "@/components/ui/CatalogTools";

export default function Finder({ entries }) {
  const records = useMemo(() => buildRecords(entries), [entries]);
  const [query, setQuery] = useState("");
  const [group, choose] = useState(0);
  const [limit, show] = useState(10);
  const { term, results } = findResults(records, query, group);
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
