"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useServices } from "./useServices";
import { matches } from "@/utils/text";
import { Icon } from "@/components/ui/Icon";
import { CatalogSearch, CatalogTally } from "@/components/ui/CatalogTools";
import { serviceGroups, serviceCards, studentTasks } from "./data/serviceCards";
import "@/styles/catalog-pages.css";
import "@/styles/tasks.css";

export function Services({ student = false }) {
  const [query, search] = useState("");
  const [group, choose, frame] = useServices();
  const entries = student ? studentTasks : serviceCards;
  const shown = entries.map(
    ({ title, text, groups }) =>
      (student || !group || groups.includes(serviceGroups[group][0])) &&
      matches(query, title, text),
  );
  const count = shown.filter(Boolean).length;
  const clear = () => {
    search("");
    choose(0);
  };
  return (
    <section
      id={student ? "hoc-vu" : "hub-services"}
      className="uth-index v2-tasks"
    >
      <div id="tien-ich">
        <div className="catalog-heading">
          <h2 className="font-headline">
            {student ? "Học vụ và hỗ trợ" : "Tìm dịch vụ"}
          </h2>
          {!student && (
            <div
              role="group"
              aria-label="Lọc dịch vụ theo nhóm người dùng"
              className="catalog-modes"
            >
              {serviceGroups.map(([code, label], i) => (
                <button
                  key={code}
                  aria-pressed={group === i}
                  onClick={() => choose(i)}
                >
                  {i === group && (
                    <span
                      className="filter-ink"
                      data-flip-id="active-service"
                      aria-hidden="true"
                    />
                  )}
                  {i ? label : "Tất cả"}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="catalog-controls">
          <CatalogSearch
            label={
              student
                ? "Tìm thủ tục, học bổng, học phí…"
                : "Tìm theo tên dịch vụ"
            }
            term={query}
            update={search}
          />
        </div>
        <CatalogTally clear={clear} filtered={query || group}>
          {count} {student ? "mục" : "dịch vụ"}
        </CatalogTally>
      </div>
      <div className="v2-task-grid" ref={frame}>
        {entries.map(({ icon, title, text, href }, i) => (
          <div
            key={icon}
            className="service-slot"
            data-out={shown[i] ? undefined : ""}
            inert={!shown[i]}
          >
            <Link href={href} prefetch={false} className="service-card">
              <span className="wash" aria-hidden="true" />
              <span className="task-symbol">
                <Icon>{icon}</Icon>
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="service-icons">
                <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            </Link>
          </div>
        ))}
        {!count && (
          <p className="v2-no-match">
            Không tìm thấy kết quả.{" "}
            <button className="underline" onClick={clear}>
              Xóa bộ lọc
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
