"use client";
import Link from "next/link";
import { useServices } from "./useServices";
import { ArrowUpRight } from "lucide-react";
import { app } from "../content";
import { servicePaths } from "../records";
import { Icon } from "./Navigation";

import catalog from "./catalog.json";
const { cards, groups } = catalog;
const destinations = cards.map(([, , , , target]) =>
  typeof target === "number" ? servicePaths[target] : target,
);
export function Services() {
  const [group, set, ref] = useServices();
  const shown = cards.map(([, , , types]) =>
    types.split(" ").includes(groups[group][0]),
  );
  return (
    <section id="hub-services" className="service-panel">
      <div id="tien-ich" className="service-sidebar">
        <h2 className="font-headline">Chọn nhóm</h2>
        <div
          role="group"
          aria-label="Lọc dịch vụ theo nhóm người dùng"
          className="service-filters"
        >
          {groups.map(([code, label], i) => (
            <button
              key={code}
              className="chip"
              aria-pressed={i === group}
              onClick={() => set(i)}
            >
              {i === group && (
                <span
                  className="filter-ink"
                  data-flip-id="active-service"
                  aria-hidden="true"
                />
              )}
              {label}
            </button>
          ))}
        </div>
        <a className="portal-app" href={app}>
          <img
            src="/app.svg"
            alt="QR tải ứng dụng UTH"
            loading="lazy"
            width="100"
            height="100"
          />
          <div>
            Ứng dụng UTH <ArrowUpRight size={17} />
            <p>Quét mã hoặc chạm để tải ứng dụng.</p>
          </div>
        </a>
      </div>
      <div className="service-list" ref={ref}>
        {cards.map(([icon, title, desc], i) => {
          const visible = shown[i];
          return (
            <div
              key={icon}
              className="service-slot"
              data-out={visible ? undefined : ""}
              inert={!visible}
            >
              <Link href={destinations[i]} className="service-card">
                <span className="wash" aria-hidden="true" />
                <Icon>{icon}</Icon>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="service-icons">
                  <ArrowUpRight
                    size={20}
                    className={
                      destinations[i].startsWith("/") ? "local-arrow" : ""
                    }
                  />
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
