"use client";

import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  Landmark,
  Mail,
  Network,
  Phone,
} from "lucide-react";
import { matches } from "@/utils/text";
import { directoryLabels, units, unitPath } from "@/features/departments/data/units";
import {
  CatalogSearch,
  CatalogTally,
  selectCatalogGroup,
} from "@/components/ui/CatalogTools";

const icons = [Network, GraduationCap, Building2, Landmark];

export function Units() {
  return (
    <Suspense fallback={<DirectoryList group={0} />}>
      <DirectoryQuery />
    </Suspense>
  );
}

function DirectoryQuery() {
  const group = Number(useSearchParams().get("nhom"));
  return <DirectoryList group={directoryLabels[group - 1] ? group : 0} />;
}

function DirectoryList({ group }) {
  const [term, query] = useState("");
  const directory = useRef(null);
  const filtered = units.filter(
    ({ title, category, description, phone, email }) =>
      matches(
        term,
        title,
        directoryLabels[category],
        description,
        phone,
        phone?.replace(/\D/g, ""),
        email,
      ),
  );
  const branches = directoryLabels.map((label, i) => ({
    label,
    entries: filtered.filter((unit) => unit.category === i),
  }));
  const count = group ? branches[group - 1].entries.length : filtered.length;

  function showResults() {
    // Keep the first matches in view when changing a sticky filter far down the list.
    if (directory.current.getBoundingClientRect().top < -20) {
      directory.current.scrollIntoView({ behavior: "instant" });
    }
  }
  function choose(next) {
    showResults();
    selectCatalogGroup("nhom", next, "danh-ba");
  }
  function reset() {
    query("");
    choose(0);
  }

  return (
    <section id="danh-ba" className="uth-index unit-directory" ref={directory}>
      <div className="directory-tools">
        <h2 className="font-headline">Tìm đơn vị</h2>
        <CatalogSearch
          id="unit-search"
          label="Tên, email, công việc…"
          term={term}
          update={(value) => {
            showResults();
            query(value);
          }}
        />
        <div className="unit-tree" role="group" aria-label="Nhóm đơn vị">
          {["Tất cả đơn vị", ...directoryLabels].map((label, i) => {
            const Icon = icons[i];
            return (
              <button
                key={label}
                aria-pressed={i === group}
                onClick={() => choose(i)}
              >
                <Icon size={18} aria-hidden="true" />
                {label}
                <span>
                  {i ? branches[i - 1].entries.length : filtered.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="directory-results">
        <CatalogTally filtered={group || term} clear={reset}>
          {count} đơn vị
        </CatalogTally>
        <div id="units-grid" className="catalog-results" key={group}>
          {branches.map(({ label, entries }, i) =>
            (!group || i === group - 1) && entries.length ? (
              <section key={label} className="unit-branch">
                <h3>{label}</h3>
                {entries.map((entry) => (
                  <Unit key={entry.id} entry={entry} />
                ))}
              </section>
            ) : null,
          )}
          {!count && (
            <p className="catalog-empty">
              Không tìm thấy đơn vị phù hợp.{" "}
              <button className="underline" onClick={reset}>
                Xem tất cả đơn vị
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Unit({ entry: { id, title, description, phone, email } }) {
  return (
    <article id={id} className="unit-card">
      <div>
        <h4>
          <Link prefetch={false} href={unitPath(id)}>
            {title}
            <ArrowUpRight
              className="catalog-arrow"
              size={19}
              aria-hidden="true"
            />
          </Link>
        </h4>
        <p>{description}</p>
      </div>
      {(phone || email) && (
        <div className="unit-contacts">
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
  );
}
