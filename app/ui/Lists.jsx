"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail, Phone, RotateCcw, Search } from "lucide-react";
import { matches, directoryLabels, units, unitPath } from "../records";
import { useSwap } from "../motion";
import Link from "next/link";

export function Units() {
  return (
    <Suspense fallback={<DirectoryList initial={0} />}>
      <DirectoryQuery />
    </Suspense>
  );
}
function DirectoryQuery() {
  const group = Number(useSearchParams().get("nhom"));
  const initial = [1, 2, 3].includes(group) ? group : 0;
  return <DirectoryList key={initial} initial={initial} />;
}
function DirectoryList({ initial }) {
  const [term, query] = useState("");
  const [tab, set, ref] = useSwap("units", initial);
  const filtered = units.filter(
    ({ title, category, description, phone, email }) =>
      matches(
        term,
        title,
        directoryLabels[category],
        description,
        phone,
        email,
      ),
  );
  const list = filtered.filter(({ category }) => !tab || tab === category + 1);
  const reset = () => {
    query("");
    set(0);
  };
  return (
    <section id="danh-ba" className="uth-index">
      <div className="index-body">
        <div className="index-tools">
          <h2 className="font-headline">Tìm đơn vị</h2>
          <label className="index-search">
            <Search size={18} aria-hidden="true" />
            <input
              aria-label="Tìm đơn vị hoặc dịch vụ"
              id="unit-search"
              className="field"
              type="search"
              placeholder="Tên, email, công việc…"
              value={term}
              onChange={(e) => query(e.target.value)}
            />
          </label>
          <div className="index-groups" role="group" aria-label="Nhóm đơn vị">
            {["Tất cả", ...directoryLabels].map((label, i) => (
              <button
                key={label}
                aria-pressed={i === tab}
                onClick={() => set(i)}
              >
                {label}
                <span>
                  {i
                    ? filtered.filter(({ category }) => category + 1 === i)
                        .length
                    : filtered.length}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="index-matches">
          <div className="index-tally">
            <span aria-live="polite">{list.length} đơn vị</span>
            <button onClick={reset} disabled={!tab && !term}>
              <RotateCcw aria-hidden="true" size={14} /> Xóa bộ lọc
            </button>
          </div>
          <div className="motion-box" ref={ref}>
            <div key={tab} id="units-grid">
              {list.map(
                ({ id, title, category, description, phone, email }) => (
                  <article key={id} id={id} className="index-row unit-card">
                    <div>
                      <span className="index-code">
                        {directoryLabels[category]}
                      </span>
                      <h3>
                        <Link prefetch={false} href={unitPath(id)}>
                          {title}
                          <ArrowUpRight
                            className="index-arrow"
                            size={20}
                            aria-hidden="true"
                          />
                        </Link>
                      </h3>
                      <p>{description}</p>
                    </div>
                    {(phone || email) && (
                      <div className="index-contacts">
                        {phone && (
                          <a href={"tel:" + phone.replace(/\D/g, "")}>
                            <Phone aria-hidden="true" size={15} /> {phone}
                          </a>
                        )}
                        {email && (
                          <a href={"mailto:" + email}>
                            <Mail aria-hidden="true" size={15} /> {email}
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                ),
              )}
              {!list.length && (
                <p className="index-empty">
                  Không tìm thấy đơn vị phù hợp.{" "}
                  <button className="underline" onClick={reset}>
                    Xem tất cả đơn vị
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
